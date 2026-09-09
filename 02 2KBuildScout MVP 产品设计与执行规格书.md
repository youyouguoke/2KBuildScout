
---

# 2K Build Scout

## MVP 产品设计与执行规格书 V1.1

**项目名称：** 2K Build Scout
**域名：** 2kbuildscout.com
**产品定位：** NBA 2K Build 决策辅助工具
**当前游戏版本：** NBA 2K27
**文档版本：** V1.1
**文档状态：** Execution Ready
**更新时间：** 2026-08-27

---

# 1. 产品一句话

> **2K Build Scout 帮玩家在做 Build 之前，先判断哪种 Build Direction 更适合自己。**

它不是：

* NBA 2K 新闻站
* Build 数值数据库
* Best Builds 排行榜
* NBA2KLab 的复制品
* AI 聊天机器人

它首先是一个：

> **Build Decision Tool**

帮助用户回答：

> **“按照我的位置、模式和主要诉求，我应该往哪个方向做 Build？”**

---

# 2. 为什么做这个产品

目前 NBA 2K Build 信息非常多。

用户搜索：

* Best 2K27 Builds
* Best PG Build
* Best Center Build
* Best Rec Build
* Best Shooting Build

会得到大量结果。

问题是：

> **用户知道“别人推荐什么”，但不一定知道“哪个适合我”。**

例如：

用户：

> PG
> Rec
> Shooting + Playmaking

真正需要的不是再看 20 个 Build。

而是：

> **你更适合 Scoring Playmaker。**

然后告诉他：

### Why

为什么推荐这个方向。

### Strengths

这个方向擅长什么。

### Trade-offs

你必须牺牲什么。

### Evidence

为什么我们这么判断。

---

# 3. 产品核心原则

整个 MVP 遵循 5 条原则。

## Principle 1：Evidence First

> **没有证据，不做确定性推荐。**

宁可：

> “We don't have a confident direction yet.”

也不：

> 编一个看起来专业的 Build。

---

## Principle 2：Trade-off First

不要只告诉用户：

> “这个 Build 很强。”

而要告诉用户：

> “它为什么适合你，以及你需要牺牲什么。”

---

## Principle 3：Honest Uncertainty

允许：

* Pending
* Unverified
* Conflicted

而不是所有内容都包装成：

> Verified / Best / Meta

---

## Principle 4：MVP Rule Engine First

MVP 不做自然语言 AI。

原因不是：

> AI 没价值。

而是：

> **MVP 的第一目标是验证“用户是否需要 Build Decision Layer”。**

规则引擎：

`Position + Mode + Priority → Direction`

足够验证这个核心假设。

同时明确承认：

> Rule Engine 的代价是灵活性较低，无法理解复杂自然语言。Phase 2 如果产品需求成立，再评估 Natural Language Assistant。

---

## Principle 5：Year-Agnostic Brand

品牌：

> **2K Build Scout**

而不是：

> 2K27 Build Scout

年份只出现在 URL 和数据层。

例如：

```text
/ nba-2k27
/ nba-2k27/builder
/ nba-2k27/builds
```

未来：

```text
/ nba-2k28
/ nba-2k28/builder
/ nba-2k28/builds
```

品牌不变。

---

# 4. MVP 核心用户

第一阶段只服务一个非常明确的人群：

> **正在创建 NBA 2K27 MyPLAYER Build，但不知道应该选择哪种方向的玩家。**

重点场景：

### Persona A

第一次做 Build。

> “我完全不知道应该怎么加点。”

### Persona B

知道自己喜欢什么，但不知道如何取舍。

> “我想投篮，也想防守，到底哪个优先？”

### Persona C

已经看过大量 Build，但选择困难。

> “网上每个人都说自己的 Build 最好。”

---

# 5. MVP 核心功能

整个 MVP 只需要一个核心闭环：

```text
Landing
   ↓
Build Planner
   ↓
3个问题
   ↓
Recommendation
   ↓
Why
Strengths
Trade-offs
Evidence
   ↓
Next Step
```

---

# 6. Build Planner

## 6.1 第一步：Position

问题：

> **What position do you expect to play most often?**

选项：

```text
PG
SG
SF
PF
C
Not sure
```

---

# 7. Not sure 处理规则

这是 V1.1 特别修正的部分。

不要为：

> Not sure

创造新的虚构 Build Direction。

---

## Position = Not sure

直接：

> Pick the position you expect to play most often. We'll give you a more relevant direction.

然后返回 Position。

---

## 为什么这样处理？

因为：

```text
Not sure Position
+
Not sure Mode
+
Defense
```

会迅速产生大量规则组合。

MVP 不应该为了覆盖边缘情况创造大量未经验证的 Research Card。

---

# 8. 第二步：Mode

问题：

> **Where will you play most often?**

选项：

```text
Rec
Park
MyCAREER
Not sure
```

---

# 9. Mode = Not sure

如果：

```text
Position = 已确定
Mode = Not sure
```

默认：

```text
Rec
```

原因：

* Rec 是多人团队场景
* 当前证据覆盖相对更完整
* 适合作为 MVP 默认场景

UI 可以显示：

> We’ll use Rec as the default because we currently have the strongest evidence there.

---

# 10. 第三步：Priority

问题：

> **What matters most to you?**

选择：

```text
Shooting
Playmaking
Defense
Rebounding
Finishing
Ball Handling
```

MVP：

> 最多选择 2 个。

---

# 11. Planner Rule Engine

核心逻辑：

```text
Position
+
Mode
+
Priority
=
Build Direction
```

当前正式推荐规则只有 4 条。

---

# 12. Research Card Dataset V1.1

当前数据状态：

| ID     | Position | Mode | Priority                 | Direction           | Status  | 推荐  |
| ------ | -------- | ---- | ------------------------ | ------------------- | ------- | --- |
| BD-001 | PG       | Rec  | Shooting + Playmaking    | Scoring Playmaker   | Pending | YES |
| BD-003 | SG       | Park | Shooting + Ball Handling | Shot-Creating Guard | Pending | YES |
| BD-004 | SF       | Rec  | Defense + Shooting       | Two-Way Wing        | Pending | YES |
| BD-005 | PF       | Rec  | Defense + Rebounding     | Defensive Big       | Pending | NO  |
| BD-006 | C        | Rec  | Rebounding + Defense     | Defensive Anchor    | Pending | YES |
| BD-002 | PG       | Rec  | Defense + Playmaking     | Two-Way Guard       | REMOVED | NO  |

---

# 13. 为什么 BD-002 被删除

这是 V1.1 一个非常重要的数据治理决定。

原假设：

```text
PG + Rec + Defense + Playmaking
→ Two-Way Guard
```

但后续真实搜索发现：

2K27 专属资料中，Lockdown Defender 的推荐位置明确偏向：

```text
SF / SG
```

而不是 PG。

因此：

> 这不是“证据不足”。

而是：

> **出现与原假设相反的 2K27 专属证据。**

所以处理方式：

```text
BD-002 → REMOVED
```

而不是：

```text
Unverified
```

也不是：

```text
Pending
```

这条规则必须写进数据治理规范。

---

# 14. BD-005如何处理

BD-005：

> PF + Rec + Defense + Rebounding → Defensive Big

目前：

* NBA2KLab：有相近方向
* Creator：存在部分支持
* 但两个来源并非完全同质

因此：

```text
Verification Status = Pending
Confidence = Low-Medium
```

但：

```text
is_recommendable = false
```

也就是说：

> 数据库里保留。

但：

> Planner 不直接推荐。

最多作为：

> Related Direction

出现。

---

# 15. Research Card 标准结构

每条方向必须具备：

```text
ID
Game Version
Position
Mode
Priorities
Direction
Who Is It For
Priorities
Strengths
Trade-offs
Evidence Sources
Verification Status
Confidence
Last Verified
Notes
Display Priority
Is Recommendable
```

---

# 16. Verification Status

正式枚举：

```text
Verified
Pending
Unverified
Conflicted
```

含义：

### Verified

有足够证据并经过确认。

### Pending

方向有证据支持，但游戏版本或具体参数仍需进一步确认。

### Unverified

目前没有足够可信证据。

### Conflicted

不同可靠来源出现明显冲突。

---

# 17. Confidence

正式枚举固定为：

```text
High
Medium
Low
```

禁止出现：

```text
Strong
Very High
Medium-High
Low-Medium
```

如果需要表达中间状态：

使用：

```text
Medium
```

并通过 Notes 描述原因。

这样前端展示统一。

---

# 18. Evidence Source

允许：

```text
Official
Community
Creator
Testing
Editorial
```

---

## Path A：完整 MVP

可以使用：

```text
Official
Community
Creator
Testing
Editorial
```

---

## Path B：Pre-launch MVP

如果 Day 0 无法获得实际游戏/设备：

禁止：

```text
Testing
```

只能使用：

```text
Official
Community
Creator
Editorial
```

同时禁止：

> “我们实测”

禁止：

> “Tested”

禁止：

> “In-game confirmed”

---

# 19. Evidence Rule A-D

## Rule A：Verified

满足：

> ≥2 个独立可信来源 + 方向一致

或：

> 官方资料明确支持。

---

# 20. Rule B：Unverified

如果：

> 只有单一弱来源

或者：

> 来源无法确认

则：

```text
Verification Status = Unverified
```

不能作为首页主推荐。

---

# 21. Rule C：No Evidence

完全找不到可信证据：

> 不发布。

不是：

> 为了凑数量硬写。

---

# 22. Rule D：Conflicted

如果：

```text
Source A → Direction A

Source B → Direction B
```

且两者都具有一定可信度：

```text
Verification Status = Conflicted
Confidence = Low
```

前端：

> **Evidence is currently inconsistent.**

同时：

```text
不作为主推荐
```

---

# 23. Conflicted 前端处理

如果 Planner 命中 Conflicted Direction：

不要直接输出：

> Recommended Build

而显示：

### Current evidence is mixed

> We found conflicting information for this direction. We’re keeping it available for reference, but we don’t currently consider it a confident recommendation.

CTA：

> See supporting evidence

而不是：

> Build this

---

# 24. Planner 无匹配规则怎么办？

例如：

```text
PF + Park + Shooting
```

目前没有对应 Research Card。

绝对不能：

> AI 临时生成一个答案。

显示：

### We don't have a confident direction yet.

然后：

> Here are the closest directions we currently have evidence for.

展示：

```text
1-2 个 Confidence 最高的相邻方向
```

并明确：

> These are reference directions, not a direct recommendation for your exact combination.

---

# 25. Recommendation 页面

推荐结果页面是整个 MVP 最重要的页面。

结构：

```text
Your Build Direction

SCORING PLAYMAKER

Best fit for:
PG · Rec · Shooting + Playmaking
```

---

# 26. Why this direction?

例如：

> This direction fits players who want to create offense while still maintaining reliable perimeter scoring.

---

# 27. Strengths

最多：

```text
3条
```

例如：

```text
• Create offense off the dribble
• Maintain perimeter shooting pressure
• Create shots for yourself and teammates
```

---

# 28. Trade-offs

这一块必须重点突出。

例如：

```text
• Less room for elite defensive investment
• Smaller builds may sacrifice finishing
• Requires stronger decision-making with the ball
```

---

# 29. Evidence

显示：

```text
Evidence
Community + Creator

Confidence
Medium

Status
Pending
```

并提供：

> See supporting evidence

查看来源。

---

# 30. 不允许使用的营销语言

MVP 禁止：

```text
Best Build
Meta Build
Guaranteed
Best in the game
100% optimal
Perfect Build
```

除非以后有明确数据证明。

---

# 31. CTA

Recommendation 页面底部：

> **Build Direction is only the starting point.**

然后：

```text
Explore Build Details
```

或者：

```text
Explore Related Builds
```

MVP 不需要自己做完整 Builder。

可以链接到：

```text
相关内容页
```

或者 Phase 1 再建设完整 Build Builder。

---

# 32. MVP 页面结构

正式 MVP：

```text
/
│
├── /nba-2k27
│
├── /nba-2k27/builder
│
├── /nba-2k27/builder-app
│
└── /about
```

---

# 33. Guides 页面处理

V1.1 明确：

> **Guides 不属于 MVP 7 天硬范围。**

因此：

```text
/nba-2k27/guides/*
```

暂不要求 MVP 完成。

Phase 1 再增加：

```text
/nba-2k27/guides/
```

例如：

```text
/nba-2k27/guides/rec-builds
/nba-2k27/guides/park-builds
/nba-2k27/guides/position-guide
```

这样避免 MVP 范围膨胀。

---

# 34. SEO策略

采用两层策略。

## Layer 1：Head Terms

覆盖：

```text
NBA 2K27 Builds
NBA 2K27 Best Builds
NBA 2K27 Builder
NBA 2K27 Build Creator
```

目的：

> 建立主题相关性 + SEO入口。

但：

> **不设置 MVP KPI。**

---

# 35. Layer 2：Decision Intent

重点：

```text
what 2k27 build should i make
2k27 build for beginners
best 2k27 build for rec
what build should i make 2k27
2k27 build decision
```

真正产品重点放在：

> Decision Intent。

---

# 36. SEO的重要认知

必须写进团队执行原则：

> **SEO Search Performance ≠ Product Demand**

如果 Day 7：

```text
Search Impressions 很低
```

只能说明：

> SEO 尚未验证。

不能直接得出：

> Build Planner 没需求。

尤其 MVP 是新域名：

> SEO 冷启动周期可能明显长于 7 天。

---

# 37. Head Terms MVP范围

为了避免内容生产资源失控：

MVP 只制作：

```text
/nba-2k27/builder
/nba-2k27/builder-app
```

作为 Head Term 承接页面。

不额外生产大量：

```text
Best PG Builds
Best SG Builds
Best Center Builds
Best Rec Builds
```

这些放到 Phase 1。

---

# 38. “Quick Build Planner”品牌表述

MVP 不使用：

> 30-second Build Planner

因为目前没有真实测试数据。

使用：

> **Quick Build Planner**

只有当真实用户测试结果：

```text
P50 completion time < 30 seconds
```

才允许改成：

> 30-second Build Planner

---

# 39. Analytics

至少记录：

```text
planner_view
planner_start
planner_position_selected
planner_mode_selected
planner_priority_selected
planner_completed
recommendation_view
evidence_view
next_step_click
planner_restart
```

---

# 40. 核心指标

## KPI 1：Search

MVP：

> **只观察，不设置判断阈值。**

观察：

```text
Impressions
Clicks
CTR
Ranking
Indexed Pages
```

原因：

> 新域名 SEO 冷启动周期可能超过 7 天。

---

# 41. KPI 2：Planner Start Rate

定义：

```text
Planner Start
÷
/planner 页面有效访问
```

不是：

> 全站访问。

参考线：

```text
<5%      弱
5%-10%   中
>10%     强
```

---

# 42. KPI 3：Completion Rate

定义：

```text
Completed Planner
÷
Planner Start
```

参考线：

```text
<20%      弱
20%-40%   中
>40%      强
```

---

# 43. KPI 4：Recommendation Action Rate

定义：

```text
Next Step Click
÷
Completed Planner
```

参考线：

```text
<10%      弱
10%-25%   中
>25%      强
```

---

# 44. 指标优先级

必须区分：

### Completed Build Decisions

回答：

> 有多少人真正使用了产品。

属于：

> **使用量指标。**

---

### Recommendation Action Rate

回答：

> 用户看到推荐之后，是否认为这个结果值得继续行动。

属于：

> **价值指标。**

因此：

> **Day 7 汇报时，以 Recommendation Action Rate 作为产品价值验证的核心证据。**

Completed Build Decisions 作为使用量辅助指标。

---

# 45. KPI假设声明

以上：

```text
5%
10%
20%
40%
25%
```

全部属于：

> **MVP 初始假设。**

不是：

> 行业基准。

不是：

> 永久标准。

Phase 2：

> 根据真实用户数据重新校准。

---

# 46. 7天执行计划

---

## Day 0：资源确认

必须确认：

```text
NBA 2K27
测试账号
测试设备
测试负责人
域名
Analytics
```

---

### Day 0 Gate

如果：

```text
游戏
+
设备
+
账号
```

无法满足：

自动进入：

> **Path B：Pre-launch MVP**

---

# 47. Path A：完整 MVP

拥有真实游戏和测试条件。

允许：

```text
Testing Evidence
真实截图
实机验证
实际操作流程
```

---

# 48. Path B：Pre-launch MVP

资源不足。

删除：

```text
实机截图
我们实测
Tested
In-game confirmed
确定性实操流程
```

Research Card：

> **禁止 Evidence Source = Testing**

只允许：

```text
Official
Community
Creator
Editorial
```

---

# 49. Path B 的执行计划

### Day 1

完成：

* 技术框架
* 域名
* 基础 UI
* Analytics

---

### Day 2

完成：

* `/nba-2k27/builder`
* `/nba-2k27/builder-app`
* Planner UI

---

### Day 3

完成：

* Research Card 调研
* Evidence Review
* 来源验证

目标：

> **至少 4 个合格方向即可。**

不强行凑 6-8 个。

---

### Day 4

完成：

* Rule Engine
* Recommendation Page
* Evidence UI
* Unverified / Conflicted 状态

---

### Day 5

完成：

* SEO
* Metadata
* Sitemap
* Analytics
* FAQ

---

### Day 6

完成：

* QA
* Mobile
* Analytics 验证
* Evidence Audit

---

### Day 7

完成：

* 正式上线
* 数据检查
* 首轮用户测试
* KPI Baseline

---

# 50. Day 3 Research 时间拆分

为避免再次出现 Research 与开发冲突：

### 上午

```text
09:00-12:00

Evidence Search
Research Card 初稿
```

### 下午

```text
13:30-15:30

Evidence Review
Conflicted 检查
来源交叉验证
```

### 下午后半段

```text
15:30-17:30

最终定稿
删除低质量方向
输出 Planner Rule
```

原则：

> **下午 Review 发现证据不足时，允许砍掉方向，不允许为了数量临时降低标准。**

---

# 51. 当前 Research Card 上线标准

不是：

> 6 条。

而是：

> **≥4 条合格方向即可上线。**

优先级：

```text
Evidence Quality
>
Coverage
>
数量
```

---

# 52. 当前正式上线方向

## BD-001

```text
PG
Rec
Shooting + Playmaking

→ Scoring Playmaker
```

状态：

```text
Pending
Confidence: Medium
Recommendable: YES
```

---

## BD-003

```text
SG
Park
Shooting + Ball Handling

→ Shot-Creating Guard
```

状态：

```text
Pending
Confidence: Low
Recommendable: YES
```

注意：

> 需要 Phase 1 补充 Park 专属证据。

---

## BD-004

```text
SF
Rec
Defense + Shooting

→ Two-Way Wing
```

状态：

```text
Pending
Confidence: Medium
Recommendable: YES
```

---

## BD-006

```text
C
Rec
Rebounding + Defense

→ Defensive Anchor
```

状态：

```text
Pending
Confidence: Medium
Recommendable: YES
```

---

# 53. 暂存方向

## BD-005

```text
PF
Rec
Defense + Rebounding

→ Defensive Big
```

状态：

```text
Pending
Confidence: Low
Recommendable: NO
```

可以作为：

> Related Direction

但不能成为：

> Direct Recommendation。

---

# 54. 删除方向

## BD-002

```text
PG
Rec
Defense + Playmaking

→ Two-Way Guard
```

状态：

```text
REMOVED
```

原因：

> 现有 2K27 专属证据出现方向冲突，并指向 SG/SF，而不是 PG。

---

# 55. Planner 当前规则

```text
IF
Position = PG
AND Mode = Rec
AND Priority includes Shooting + Playmaking
THEN
BD-001
```

---

```text
IF
Position = SG
AND Mode = Park
AND Priority includes Shooting + Ball Handling
THEN
BD-003
```

---

```text
IF
Position = SF
AND Mode = Rec
AND Priority includes Defense + Shooting
THEN
BD-004
```

---

```text
IF
Position = C
AND Mode = Rec
AND Priority includes Rebounding + Defense
THEN
BD-006
```

---

# 56. Not sure 规则

```text
Position = Not sure
→ Reselect Position
```

---

```text
Mode = Not sure
+
Position 已确定
→ Default Mode = Rec
```

---

```text
No matching rule
→ 不生成新推荐
```

而是：

> 展示最接近的 1-2 个已验证方向。

---

# 57. MVP 不做什么

非常重要。

MVP 明确不做：

### ❌ 完整 Build Creator

### ❌ 属性点自动计算

### ❌ Badge Calculator

### ❌ Animation Requirements

### ❌ Jump Shot Builder

### ❌ AI Chat

### ❌ Natural Language Build Assistant

### ❌ Best Build 排行榜

### ❌ 用户 Build 社区

### ❌ 登录系统

### ❌ 用户账户体系

### ❌ 大规模数据库

---

# 58. 为什么不做 AI

不是认为 AI 没价值。

而是：

> **规则引擎是 MVP 阶段为了验证核心需求而做出的范围控制。**

如果用户验证成立：

Phase 2 可以增加：

```text
Natural Language Assistant
```

例如：

> “I'm 6'6 and mostly play Rec with randoms. I want to shoot but still defend. What should I prioritize?”

这时候 AI 才真正有意义。

---

# 59. 规则引擎的代价

必须诚实记录：

规则引擎：

### 优点

* 可解释
* 可验证
* 可控
* 开发快
* 不容易产生幻觉

### 缺点

* 灵活性低
* 组合覆盖有限
* 无法理解自然语言
* 很难处理复杂用户约束

因此：

> 如果 Phase 2 用户流失原因来自“Planner 太死板”，优先考虑自然语言交互。

---

# 60. Definition of Done

## Product

* [ ] 首页完成
* [ ] Planner完成
* [ ] Recommendation完成
* [ ] Evidence展示完成
* [ ] Next Step完成
* [ ] Mobile适配完成

---

## Content

* [ ] ≥4个合格 Research Card
* [ ] 每条有 Evidence Source
* [ ] 每条有 Verification Status
* [ ] 每条有 Confidence
* [ ] BD-002已删除
* [ ] BD-005不进入默认推荐

---

## Data

* [ ] Rule Engine完成
* [ ] Not sure处理完成
* [ ] No Match处理完成
* [ ] Conflicted处理完成
* [ ] Path B禁用 Testing

---

## Analytics

* [ ] Planner View
* [ ] Planner Start
* [ ] Planner Complete
* [ ] Recommendation View
* [ ] Evidence View
* [ ] Next Step Click

---

## Quality

* [ ] 无AI伪造截图
* [ ] 无虚假实机测试声明
* [ ] 无未经证实的“Best”
* [ ] 无编造Evidence
* [ ] 无虚构URL
* [ ] 所有外部来源可访问
* [ ] Mobile正常
* [ ] Analytics正常

---

# 61. Day 7 决策矩阵

## STRONG GO

```text
Start Rate >10%
AND
Completion Rate >40%
AND
Action Rate >25%
```

说明：

> 用户愿意使用，而且推荐结果具有明显行动价值。

进入：

> Phase 1。

---

# 62. GO

例如：

```text
Start Rate 5-10%
Completion Rate 20-40%
Action Rate 10-25%
```

说明：

> 有初步需求，但还需要优化体验。

继续：

> 小规模迭代。

---

# 63. ITERATE

典型情况：

```text
Planner Start >5%
但
Completion <20%
```

说明：

> 用户有兴趣，但 Planner 流程存在问题。

优化：

```text
问题数量
UI
文案
选项
推荐解释
```

而不是直接判定产品没有需求。

---

# 64. STOP

例如：

```text
Start Rate <5%
AND
Completion <20%
AND
Action Rate <10%
```

同时结合：

> 用户反馈没有明显需求。

才考虑：

> STOP。

注意：

**SEO低不能单独触发 STOP。**

---

# 65. 7天后真正要回答的三个问题

### 问题一

> 用户愿不愿意开始使用 Planner？

看：

> Planner Start Rate。

---

### 问题二

> 用户愿不愿意完成 Planner？

看：

> Completion Rate。

---

### 问题三

> 用户看到结果后，认为它有价值吗？

看：

> **Recommendation Action Rate。**

第三个是最重要的。

---

# 66. Phase 1 如果验证成立

下一阶段才考虑：

```text
更多 Position
+
更多 Mode
+
更多 Research Card
```

以及：

```text
Build Database
Build Comparison
Attribute Threshold
Badge Requirements
Animation Requirements
```

---

# 67. Phase 2

如果用户确实需要决策辅助：

加入：

### Natural Language Assistant

例如：

> “I'm a 6'7 SF playing Rec with randoms. I care about defense and shooting but don't want to be useless offensively.”

系统可以理解：

```text
Height
Position
Mode
Priority
Playstyle
Trade-off Preference
```

再调用：

```text
Research Card
+
Rule Engine
+
Build Data
```

---

# 68. 2K28战略

这是这个项目必须提前解决的问题。

品牌：

> **2K Build Scout**

而不是：

> NBA 2K27 Build Scout。

因此 2K28 到来后：

```text
2kbuildscout.com
```

继续存在。

增加：

```text
/nba-2k28
```

同时保留：

```text
/nba-2k27
```

形成：

```text
2K27
2K28
2K29
...
```

---

# 69. 产品真正的长期资产

不是：

> 2K27文章。

而是：

> **Build Decision Engine。**

长期结构：

```text
User Intent
      ↓
Decision Engine
      ↓
Research
      ↓
Evidence
      ↓
Build Direction
      ↓
Build Data
```

每年只需要替换：

```text
Game Version
Research
Rules
Build Data
```

而不是重新做一个网站。

---

# 70. MVP最终产品形态

用户进入：

> **2K Build Scout**

看到：

> **Not sure what build to make?**

点击：

> **Start Build Planner**

回答：

```text
Position
↓
Mode
↓
Priority
```

得到：

> **Your Build Direction**

例如：

> **Two-Way Wing**

然后看到：

```text
Why
Strengths
Trade-offs
Evidence
Confidence
```

最后：

> **Explore this direction**

整个产品到这里就完成了核心价值闭环。

---

# 71. 最重要的产品判断

我们不是在验证：

> “能不能做一个 NBA 2K 网站？”

而是在验证：

> **“NBA 2K 玩家是否愿意使用一个专门帮助自己做 Build 取舍决策的工具？”**

这是整个 MVP 唯一需要回答的问题。

---

# 72. 最终执行原则

团队只需要记住这 6 句话：

> **1. 不和 NBA2KLab 拼内容数量，拼决策体验。**

> **2. 不为了凑 Research Card 数量降低证据标准。**

> **3. 没证据就说没证据，方向冲突就告诉用户冲突。**

> **4. MVP 用规则引擎验证需求，不代表长期不做 AI。**

> **5. SEO 是流量验证，Planner Action 是产品价值验证，两者不能混为一谈。**

> **6. 2K27只是第一年，2K Build Scout才是长期品牌。**

---

## V1.1 冻结结论

**当前可以正式进入开发。**

MVP 的真正范围已经非常清楚：

```text
2K Build Scout
        │
        ▼
Quick Build Planner
        │
 ┌──────┼──────┐
 ▼      ▼      ▼
Position Mode Priority
        │
        ▼
Rule Engine
        │
        ▼
Build Direction
        │
 ┌──────┼─────────┐
 ▼      ▼         ▼
Why   Strengths  Trade-offs
        │
        ▼
Evidence + Confidence
        │
        ▼
Next Step
```

