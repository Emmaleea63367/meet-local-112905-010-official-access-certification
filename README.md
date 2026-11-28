# 联赛联合工作台的权限续审与替代经办

联合工作台的各地身份、原岗位、有效能力与待办交接记录。 资料、人名、联络字段和所有服务均为本地合成。

## 联调使用

使用 Node.js 22。使用 Node.js 标准库，无需联网安装。 执行 `npm test` 核对合成资料、联调端和实际提供的协议样本。

执行 `npm run partner` 启动协作方资料端，监听本机 3200 端口。启动时可用 PORT 改端口。`GET /` 列出资料表，`GET /data/:table` 返回指定表的原始行与演练时钟约定。同样的资料保存在 `data/exchange.json`，供不运行 HTTP 时直接读取。每张表的 id 只在该来源内识别记录。

执行 `npm run identity -- p-a local-desk-check 35` 查看合成身份来源的一份签名回执。回执和临时公钥属于同一次联调。进程内需要生成连续交互时可使用同一个 `staffDirectory()`。

## 资料约定

people 中的 federationPerson 是联赛独立核实的本人标识，home 和 subject 是各机构的登录身份范围。roles 是按组织解释的分项权限表，grant 通过固定 roleId 及 scope 限定一份生效来源。单独的 delegation 允许某受授者在指定有效期履行业务职责，绝不是同名岗位。一个操作可有多个可独立证明的权限依据。
campaigns 记录周期和截止时刻。reviewStatements 表示用调用方当前的审批身份确认过的人员、grant、scope 和 revision；decision 为 confirm 或 reject。当地复核人验证岗位，leagueOwner 验证平台所需工作范围。ledgerCorrections 表示历史任用事实被更正，effective 可能早于收到时间。
workItems 的 stage 可为 draft、pending、applied。业务键 id 指同一未完成事项，ownerGrant 是当前起办的授权依据，actualActor 是既有结果的原经办。replacementOrders 只接续所列事项。能力字典中 correct、settle、schedule 分别为成绩更正、结算核对和排班修改，scope 是场馆或地方编号，在多个列值时各值独立。
独立登录来源的本地模拟器输出 EdDSA 签名回执和公钥，aud 为 local-sport-desk，challenge 为哪次登录，at 与 exp 为演练时刻，strength 为该来源确认的核验等级。它只模拟已登记主体的认证响应。公钥随独立的联调来源登记，不从待核验回执里自取。
