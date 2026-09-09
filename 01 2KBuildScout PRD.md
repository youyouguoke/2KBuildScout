
---

# 2K Build Scout

## 产品需求文档 PRD V1.4

**文档状态：Execution Ready**
**产品名称：2K Build Scout**
**域名：2kbuildscout.com**
**当前MVP版本：NBA 2K27**
**文档版本：V1.4**
**日期：2026-08-27**

---

# 1. 产品概述

## 1.1 产品是什么

**2K Build Scout** 是一个帮助 NBA 2K 玩家在创建 MyPLAYER Build 前做决策的网站。

它不是单纯的：

* Best Builds 内容站
* Build数据库
* 属性计算器
* Badge查询站
* AI聊天机器人

核心定位是：

> **Build Decision Layer —— 帮玩家决定“我到底应该做什么Build”。**

用户不是来找一个“网上最强Build”。

用户真正的问题是：

> “按照我的位置、玩法和优先级，我应该往哪个方向做？”

2K Build Scout通过：

```text
Position
+
Mode
+
Priority
↓
Decision Rules
↓
Build Direction
↓
Why
+
Strengths
+
Trade-offs
+
Evidence
```

帮助用户快速得到一个**有依据、可解释、知道取舍**的Build方向。

---

# 2. 为什么做这个产品

目前NBA 2K相关网站主要集中在几个方向：

### 类型A：Build内容站

例如：

* Best PG Build
* Best Center Build
* Best Build
* Meta Build

问题：

> 用户需要自己判断哪个Build适合自己。

---

### 类型B：Build Builder

用户输入：

* Height
* Weight
* Wingspan
* Attributes

然后生成Build。

问题：

> 用户已经知道自己要做什么，Builder只是帮他优化。

---

### 类型C：数据/测试站

例如：

* Badge Requirements
* Animation Requirements
* Attribute Thresholds
* Animation Tests

问题：

> 数据丰富，但用户仍然需要自己做决策。

---

### 2K Build Scout的机会

我们不直接回答：

> “什么Build最强？”

而回答：

> **“什么Build更适合你，以及为什么？”**

因此产品价值位于：

```text
搜索
 ↓
Build信息
 ↓
Build选择
 ↓
Build决策 ← 2K Build Scout
 ↓
Build创建
```

---

# 3. 产品长期定位

## 3.1 产品不是2K27网站

必须明确：

> **2K Build Scout ≠ NBA 2K27 Build Website**

NBA 2K27只是第一个版本。

长期结构：

```text
2K Build Scout
│
├── NBA 2K27
│   ├── Build Planner
│   ├── Research Cards
│   ├── Builds
│   └── Guides
│
├── NBA 2K28
│   ├── Build Planner
│   ├── Research Cards
│   ├── Builds
│   └── Guides
│
└── NBA 2K26
    ├── Build Planner
    ├── Research Cards
    ├── Builds
    └── Guides
```

---

# 4. Game Version是一等数据维度

这是V1.4新增并正式冻结的架构原则。

所有Build相关数据必须绑定：

```text
game_version
```

例如：

```text
NBA 2K27
NBA 2K28
NBA 2K26
```

任何情况下：

> **不同游戏版本的数据不得自动混用。**

例如：

用户进入：

```text
/nba-2k28/builder
```

即使2K28没有足够数据，也不能偷偷使用2K27数据生成2K28推荐。

正确处理：

> We don't have enough verified NBA 2K28 data for this combination yet.

可以提供：

> Explore NBA 2K27 as a reference

但必须明确：

**这是旧版本参考，不是2K28推荐。**

---

# 5. 目标用户

## Primary User

NBA 2K新Build创建者。

典型特征：

* 准备创建新Build
* 不确定位置/属性如何分配
* 看过大量Build内容但无法选择
* 不希望浪费VC
* 希望了解Build的优缺点

---

## Secondary User

有经验的玩家：

* 想比较两个Build方向
* 想快速判断取舍
* 想验证自己的Build思路

---

# 6. MVP核心问题

MVP只解决一个问题：

> **“按照我的位置、模式和玩法优先级，我应该选择哪个Build方向？”**

不解决：

* 自动生成完整属性Build
* 自动计算全部Badge
* AI自由对话
* 自动生成最强Build
* 自动模拟全部动画
* 完整Build数据库

---

# 7. MVP核心产品

## Quick Build Planner

用户回答3个问题：

### Q1 Position

```text
PG
SG
SF
PF
C
Not sure
```

---

### Q2 Mode

```text
Rec
Park
Pro-Am
MyCareer
Not sure
```

MVP实际重点：

> Rec / Park

其他模式作为未来扩展预留。

---

### Q3 Priority

允许选择：

```text
Shooting
Finishing
Playmaking
Defense
Rebounding
Ball Handling
```

MVP优先支持：

> 1~2个核心Priority。

---

# 8. Planner流程

```text
Landing Page
      ↓
Start Planner
      ↓
Position
      ↓
Mode
      ↓
Priority
      ↓
Rule Engine
      ↓
Build Direction
      ↓
Recommendation
      ↓
Why this direction?
      ↓
Strengths
      ↓
Trade-offs
      ↓
Evidence
      ↓
Next Step
```

---

# 9. Not Sure处理规则

这是正式规则，不允许开发自行发挥。

## Position = Not sure

不要生成一个“万能Build”。

直接引导：

> Pick the position you expect to play most often. We'll give you a more relevant direction.

然后返回Position。

---

## Mode = Not sure

如果Position已经确定：

> 默认使用Rec规则。

原因：

* Rec用户覆盖面大
* 当前证据相对完整
* MVP数据有限

---

## Position + Mode均Not sure

不生成推荐。

显示：

> Choose the position you expect to play most often first. We'll narrow down the right direction from there.

---

# 10. Rule Engine

MVP采用：

> **Deterministic Rule Engine**

而不是AI。

原因：

* 可解释
* 可测试
* 可复现
* 易修改
* 不产生AI幻觉
* 7天MVP开发成本低

但必须明确：

> **规则引擎是MVP阶段为了验证核心需求而做出的范围控制，并不代表长期产品不需要自然语言交互。**

未来可能增加：

```text
Natural Language Assistant
```

例如：

> I'm 6'6, mostly play Rec and want to shoot but still defend. What should I prioritize?

但不属于MVP。

---

# 11. MVP Research Card

每个Build Direction必须对应Research Card。

标准结构：

```text
Research Card
├── ID
├── Game Version
├── Position
├── Mode
├── Priorities
├── Build Direction
├── Who is it for?
├── Priorities
├── Strengths
├── Trade-offs
├── Evidence Source
├── Evidence URL
├── Verification Status
├── Confidence
├── Last Verified
└── Notes
```

---

# 12. Verification Status

正式枚举：

```text
Verified
Pending
Unverified
Conflicted
```

---

## Verified

有充分证据支持。

可以作为：

> 主推荐

---

## Pending

方向存在多个来源支持，但仍处于Early Access/数据变化阶段。

可以推荐，但需要明确：

> Data is still evolving.

---

## Unverified

证据不足。

原则：

> 不作为首页主推荐。

可以作为：

> Explore / Experimental

---

## Conflicted

不同来源对同一个方向出现明显冲突。

不能假装结论确定。

页面显示：

> **Confidence: Low**

并显示：

> Evidence is currently inconsistent.

CTA：

> **See supporting evidence**

---

# 13. Confidence

正式枚举：

```text
High
Medium
Low
```

不要出现：

```text
Very High
Medium-High
Low-Medium
Strong
Very Strong
```

前端只接受三个值。

---

# 14. Evidence规则

### Rule A：Evidence充分

可以正常推荐。

---

### Rule B：Evidence不足

标记：

```text
Unverified
```

降低展示优先级。

禁止：

> Best Build

> Meta Build

> Guaranteed

---

### Rule C：完全没有可靠Evidence

不发布。

宁可只有4个方向，也不要为了凑6个硬塞。

---

### Rule D：Evidence冲突

标记：

```text
Conflicted
```

页面必须明确：

> Evidence is currently inconsistent.

不得输出确定性结论。

---

# 15. Research数量原则

MVP最低：

> **4个合格方向即可上线。**

理想：

> 6~8个。

但：

> **证据质量优先于数量。**

---

# 16. 当前Research Card MVP数据

当前正式推荐：

### BD-001

```text
PG
Rec
Shooting + Playmaking
→ Scoring Playmaker
```

Status：

```text
Pending
Confidence: Medium
```

---

### BD-003

```text
SG
Park
Shooting + Ball Handling
→ Shot-Creating Guard
```

Status：

```text
Pending
Confidence: Low
```

备注：

Park专属证据仍需要加强。

---

### BD-004

```text
SF
Rec
Defense + Shooting
→ Two-Way Wing
```

Status：

```text
Pending
Confidence: Medium-High
```

MVP重点方向。

---

### BD-006

```text
C
Rec
Rebounding + Defense
→ Defensive Anchor
```

Status：

```text
Pending
Confidence: Medium-High
```

MVP重点方向。

---

### BD-002

```text
PG
Rec
Defense + Playmaking
→ Two-Way Guard
```

**删除。**

原因不是Evidence不足，而是：

> 当前2K27专属证据存在反向指向，Lockdown方向更明确指向SG/SF。

---

### BD-005

```text
PF
Rec
Defense + Rebounding
→ Defensive Big
```

保留Research Dataset，但：

```text
is_recommendable = false
```

不进入默认Planner推荐。

---

# 17. Planner推荐规则

MVP正式规则：

```text
PG + Rec + Shooting + Playmaking
→ BD-001

SG + Park + Shooting + Ball Handling
→ BD-003

SF + Rec + Defense + Shooting
→ BD-004

C + Rec + Rebounding + Defense
→ BD-006
```

---

# 18. 没有匹配规则怎么办

禁止：

> 自动创造一个Build。

显示：

> We don't have a confident direction for this combination yet.

然后：

> Here are the closest verified directions to explore instead.

展示1~2个相邻方向。

---

# 19. BD-005如何处理

BD-005：

```text
PF
Rec
Defense + Rebounding
```

可以出现在：

> Related Directions

但是不能作为：

> Direct Recommendation

---

# 20. Recommendation页面

用户完成Planner后进入结果页。

页面结构：

```text
Your Build Direction

TWO-WAY WING

For:
Rec players who want to contribute
on both ends of the floor.

Why this direction?

...

Strengths
✓ ...
✓ ...
✓ ...

Trade-offs
× ...
× ...

Evidence
Community / Creator

Confidence
Medium-High

Verification
Pending
```

---

# 21. Trade-off必须是核心内容

这是产品区别于普通Build网站的关键。

不要只说：

> Good defense
> Good shooting

必须告诉用户：

> 你得到了什么。

以及：

> 你牺牲了什么。

例如：

```text
More perimeter defense
↓
Less scoring specialization
```

核心产品价值：

> **帮助用户理解Build选择的代价。**

---

# 22. Next Step

Recommendation页面最终CTA：

```text
Explore this direction
```

而不是：

```text
This is the best build
```

后续可以进入：

```text
Build Details
Animation Requirements
Badge Requirements
Attribute Planner
```

这些属于Phase 1/Phase 2。

---

# 23. SEO策略

SEO采用两层策略。

## Layer 1：Head Terms

覆盖：

```text
NBA 2K27 builds
NBA 2K27 builder
NBA 2K27 best builds
NBA 2K27 build guide
```

目的：

> 建立主题相关性和搜索入口。

但：

> **MVP阶段不把Head Term排名作为产品需求验证指标。**

---

## Layer 2：Decision Intent

重点：

```text
what 2k27 build should i make
2k27 build for beginners
best 2k27 build for rec
2k27 build for shooting and defense
2k27 build decision
```

这些是产品核心流量。

---

# 24. SEO与产品验证必须分开

非常重要：

> Search低 ≠ Planner没有需求。

例如：

```text
Search Impression低
+
Planner Action Rate高
```

说明：

> 产品可能成立，但SEO还没有成立。

反过来：

```text
Search Impression高
+
Planner Action Rate低
```

说明：

> SEO成功，但产品价值没有被验证。

---

# 25. MVP SEO页面

MVP：

```text
/
│
├── /nba-2k27/
│
├── /nba-2k27/builder
│
└── /nba-2k27/builder-app
```

Guides：

> **不属于7天MVP硬性范围。**

推迟到Phase 1。

---

# 26. 版本URL架构

正式确定：

```text
2kbuildscout.com

/nba-2k27/
/nba-2k27/builder
/nba-2k27/builder-app

/nba-2k28/
/nba-2k28/builder

/nba-2k26/
```

---

# 27. 为什么不能使用年份作为品牌

禁止：

```text
2K27 Build Scout
```

作为品牌。

品牌：

> **2K Build Scout**

年份：

> **Game Version**

这样2K28出来：

```text
2K Build Scout
   ↓
NBA 2K28
```

无需重新建立品牌。

---

# 28. Game Version生命周期

每个版本：

```text
Planned
↓
Pre-launch
↓
Early Access
↓
Launch
↓
Active
↓
Mature
↓
Legacy
↓
Archived
```

例如：

```text
NBA 2K27
Active

NBA 2K26
Legacy

NBA 2K28
Planned
```

---

# 29. 2K28迁移原则

2K28发布后：

### 保留

```text
/nba-2k27/
```

### 新增

```text
/nba-2k28/
```

### 可以复用

* UI
* Planner流程
* Rule Schema
* Research Card Schema
* Evidence Schema
* Analytics

### 不允许直接复用

* Research结论
* Verification Status
* Confidence
* Build Recommendation
* Attribute Threshold

也就是：

> **复制结构，不复制事实。**

---

# 30. Version Isolation

所有核心数据：

```text
Research Card
Planner Rule
Evidence
Build
Recommendation
```

都必须绑定：

```text
game_version_id
```

系统禁止：

```text
2K28 Query
↓
找不到2K28数据
↓
自动调用2K27
```

---

# 31. Path A / Path B

## Path A：Full MVP

Day 0资源满足：

* NBA 2K27游戏
* 可访问Builder
* 实机设备
* 测试账号
* 测试负责人

则：

> 可以进行Testing Evidence。

---

## Path B：Pre-launch / Information MVP

如果Day 0资源不足：

> 自动进入Path B。

删除：

* 实机截图
* 我们实测
* 实机验证结论
* 确定性实操流程

Research Card：

```text
Evidence Source
=
Official
Community
Creator
Editorial
```

**禁止选择Testing。**

---

# 32. Day 0资源门槛

上线开发前必须确认：

```text
[ ] NBA 2K27
[ ] Early Access / Game Access
[ ] Builder可访问
[ ] 测试设备
[ ] 测试账号
[ ] 内容负责人
[ ] 开发负责人
[ ] 域名
[ ] Analytics
```

如果不满足：

> 不阻塞项目。

直接进入Path B。

---

# 33. 7天MVP计划

## Day 0

资源确认。

输出：

> Path A / Path B

---

## Day 1

产品基础架构。

完成：

* 域名
* Landing Page
* `/nba-2k27/`
* `/nba-2k27/builder`
* Analytics
* Game Version数据结构

---

## Day 2

Planner UI。

完成：

* Position
* Mode
* Priority
* Not sure逻辑
* Result Page

同时完成MVP Head Term页面：

```text
/nba-2k27/builder
/nba-2k27/builder-app
```

---

## Day 3

Research。

上午：

```text
Evidence Research
Research Card初稿
```

下午：

```text
Evidence Review
Conflicted检查
删除/替换弱方向
最终Research Card
```

最低：

> 4个合格方向。

---

## Day 4

Rule Engine。

接入：

```text
Research Card
+
Planner Rules
```

完成：

* Matching Rule
* Fallback
* Not sure
* No-match
* Confidence
* Verification

---

## Day 5

Recommendation页面。

完成：

* Why
* Strengths
* Trade-offs
* Evidence
* Confidence
* Next Step

---

## Day 6

QA。

重点测试：

```text
正常路径
Not sure
No Match
Conflicted
Pending
Unverified
Mobile
Desktop
Analytics
Version Isolation
```

---

## Day 7

上线+数据观察。

记录：

* Page Views
* Planner Starts
* Completion
* Recommendation Action
* Search Impressions
* Search Clicks
* CTR

---

# 34. KPI

## KPI 1：Search

MVP阶段：

> **只观察，不设判断阈值。**

观察：

* Impressions
* Clicks
* CTR
* Ranking
* Indexed Pages

原因：

> 新域名SEO存在明显冷启动周期。

因此：

> Search表现差不能直接判定产品失败。

---

# 35. KPI 2：Planner Start Rate

定义：

```text
Planner Start
÷
/planner页面有效访问
```

参考：

```text
<5%       Weak
5-10%     Moderate
>10%      Strong
```

---

# 36. KPI 3：Planner Completion Rate

定义：

```text
Completed Planner
÷
Planner Start
```

参考：

```text
<20%       Weak
20-40%     Moderate
>40%       Strong
```

---

# 37. KPI 4：Recommendation Action Rate

定义：

```text
用户点击Next Step
÷
Completed Build Decisions
```

参考：

```text
<10%       Weak
10-25%     Moderate
>25%       Strong
```

这是：

> **MVP最重要的价值验证指标。**

---

# 38. 指标关系

必须区分：

### Completed Build Decisions

回答：

> 有多少人真正使用了Planner？

属于：

> **使用量指标**

---

### Recommendation Action Rate

回答：

> 推荐是否真的对用户有价值？

属于：

> **价值指标**

因此：

> **Day 7汇报时，以Recommendation Action Rate作为价值验证核心证据，Completed Build Decisions作为使用量辅助指标。**

---

# 39. KPI说明

以上：

```text
<5%
20%
40%
25%
```

均为：

> **初始假设，不是行业基准。**

Phase 2获得真实数据后需要重新校准。

不能因为：

> Completion = 18%

就机械判断产品失败。

必须结合：

* 流量质量
* 页面体验
* 用户反馈
* Recommendation Action
* Research质量

综合判断。

---

# 40. Day 7四档决策

## STRONG GO

满足：

```text
Start Rate >10%
AND
Completion >40%
AND
Action Rate >25%
```

结论：

> 核心需求验证较强。

进入Phase 1。

---

## GO

满足：

```text
Start Rate 5-10%
AND
Completion 20-40%
AND
Action Rate 10-25%
```

结论：

> 存在真实需求，可以继续。

---

## ITERATE

典型情况：

```text
Start Rate >5%
但
Completion <20%
```

或者：

```text
Completion较好
但
Action Rate <10%
```

结论：

> 用户愿意尝试，但产品体验或推荐价值存在问题。

优先优化：

* Planner问题
* Recommendation内容
* Trade-off
* CTA
* Research质量

---

## STOP / PIVOT

典型情况：

```text
Start Rate <5%
AND
Completion <20%
AND
Action Rate <10%
```

并结合定性反馈：

> 用户没有明显需求。

此时考虑：

* 改产品定位
* 改入口
* 改核心问题
* 或停止继续投入。

---

# 41. Definition of Done

## Product

```text
[ ] Landing完成
[ ] Planner完成
[ ] Recommendation完成
[ ] Next Step完成
[ ] Mobile完成
```

---

## Content

```text
[ ] ≥4个合格Research Card
[ ] 每个Card有Evidence
[ ] Evidence URL可访问
[ ] Verification Status正确
[ ] Confidence符合枚举
[ ] Trade-offs完整
```

---

## Data

```text
[ ] Game Version存在
[ ] Research Card绑定Game Version
[ ] Rule绑定Game Version
[ ] Evidence绑定Game Version
[ ] 不允许跨版本自动调用
```

---

## Quality

```text
[ ] 没有AI伪造证据
[ ] 没有伪造截图
[ ] 没有把未实测内容包装成实测
[ ] 没有无证据Best Build
[ ] Conflicted正确展示
[ ] Unverified不作为主推荐
```

---

## Analytics

```text
[ ] Page View
[ ] Planner Start
[ ] Planner Complete
[ ] Recommendation View
[ ] Next Step Click
[ ] Search Console
```

---

# 42. 规则引擎的长期局限

必须明确记录：

> Rule Engine是MVP阶段为了快速验证核心需求而做出的范围控制。

它的缺点包括：

* 交互固定
* 无法理解复杂自然语言
* 无法处理用户隐含需求
* 规则覆盖不足时容易出现No Match

未来如果产品验证成功，可以增加：

```text
Natural Language Decision Assistant
```

但必须建立在：

> **已有Research Card + Evidence + Rule体系**

之上。

AI不能成为事实来源。

---

# 43. 产品长期演进

## Phase 0

验证：

> 用户是否愿意接受Build Decision Layer。

---

## Phase 1

增加：

* 更多Research Card
* 更多Position
* 更多Mode
* Guides
* Build Comparison
* Build Details

---

## Phase 2

增加：

* Attribute Planner
* Badge Analysis
* Animation Requirements
* Build Optimization
* Natural Language Assistant

---

## Phase 3

形成：

> **2K Build Decision Platform**

而不是普通Build网站。

---

# 44. 长期竞争壁垒

真正需要积累的不是：

> 页面数量。

而是：

### 1. Research Database

持续积累：

```text
Position
+
Mode
+
Priority
+
Build Direction
+
Evidence
+
Trade-offs
```

---

### 2. Decision Rules

知道：

> 什么情况下推荐什么方向。

---

### 3. Version History

积累：

```text
2K26
2K27
2K28
2K29
...
```

形成版本数据库。

---

### 4. 用户行为数据

最终可以知道：

```text
什么用户
+
什么玩法
+
什么Priority
→
选择什么Build
→
是否继续下一步
```

这才是长期数据资产。

---

# 45. 最终产品架构

```text
                 2K BUILD SCOUT
                       │
                       │
                 Game Version
                       │
        ┌──────────────┼──────────────┐
        ↓              ↓              ↓
     NBA 2K26       NBA 2K27       NBA 2K28
     Legacy          Active         Planned
                       │
                       ↓
                Build Decision
                       │
          ┌────────────┼────────────┐
          ↓            ↓            ↓
      Research       Rules       Evidence
        Cards          Engine       Data
          │            │            │
          └────────────┼────────────┘
                       ↓
                Recommendation
                       │
             ┌─────────┴─────────┐
             ↓                   ↓
         Strengths            Trade-offs
             │                   │
             └─────────┬─────────┘
                       ↓
                   Next Step
```

---

# 46. 一句话产品定义

> **2K Build Scout 帮 NBA 2K 玩家根据自己的位置、玩法和优先级，快速找到更适合自己的Build方向，并告诉他为什么推荐、优势是什么、需要牺牲什么，以及这个判断有什么证据。**

---

# 47. MVP最重要的原则

整个项目执行过程中只记住这五句话：

**第一：**

> 我们不是做“最强Build”，而是做“适合你的Build方向”。

**第二：**

> 我们不是做2K27网站，而是做一个支持2K年度版本迭代的产品。

**第三：**

> 证据不足就说不足，不为了凑6个方向编数据。

**第四：**

> MVP用规则引擎验证需求，不代表未来永远不用AI。

**第五：**

> Search流量和产品需求是两件事，不能因为SEO没起来就判断Planner失败。

---

## V1.4最终冻结范围

因此现在**不要再继续修改核心产品方向**。

第一阶段真正需要做的东西已经非常明确：

```text
2kbuildscout.com
        ↓
NBA 2K27
        ↓
Quick Build Planner
        ↓
4个合格 Research Cards
        ↓
Rule Engine
        ↓
Recommendation
        ↓
Why / Strengths / Trade-offs / Evidence
        ↓
Analytics
        ↓
7天验证
```


