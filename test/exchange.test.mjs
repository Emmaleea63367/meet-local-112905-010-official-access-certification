import assert from 'node:assert/strict';
import { once } from 'node:events';
import { verify } from 'node:crypto';
import test from 'node:test';
import { createPartner, source } from '../tools/local-partner.mjs';

const tables = source.tables;
test('联调资料编号和来源可读', async () => {
  const server = createPartner();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    const index = await (await fetch(base)).json();
    assert.equal(index.name, source.title);
    for (const key of source.entryTables) {
      const response = await fetch(base + '/data/' + key);
      assert.equal(response.status, 200);
      const body = await response.json();
      assert.deepEqual(body.rows, tables[key]);
      assert(body.rows.length > 0);
      assert.equal(new Set(body.rows.map(r => r.id)).size, body.rows.length);
    }
    assert.equal((await fetch(base + '/data/missing')).status, 404);
  } finally {
    server.close();
  }
});

import { staffDirectory } from '../tools/generated-staff.mjs';
test('模拟身份服务发出的回执有独立的签名及挑战', () => {
  const { token, publicKey } = staffDirectory().issue("p-a", '本地挑战', 35);
  const [header, payload, signature] = token.split('.');
  assert(verify(null, Buffer.from(header + '.' + payload), publicKey, Buffer.from(signature, 'base64url')));
  const claims = JSON.parse(Buffer.from(payload, 'base64url'));
  assert.equal(claims.challenge, '本地挑战');
  assert.equal(claims.aud, 'local-sport-desk');
  assert.equal(claims.exp, 38);
});

test('资料关系 review', () => { const [left, right] = tables.reviewStatements; assert.equal(left.grant, right.grant); assert.notDeepEqual(left.scope, right.scope); const [cycle] = tables.campaigns; assert(tables.grants.some(r => r.start > cycle.start && !cycle.reviewGrants.includes(r.id))); });

test('资料关系 scope', () => { const [order] = tables.replacementOrders; const item = tables.workItems.find(r => r.id === order.workItem); const replacement = tables.grants.find(r => r.id === order.newGrant); assert(replacement.scope.includes(item.scope)); assert(tables.grants.find(r => r.id === "g4").scope.includes(item.scope)); assert(tables.workItems.some(r => r.stage === "applied")); });
