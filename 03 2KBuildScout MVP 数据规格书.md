
---

# 2K Build Scout

# MVP 数据规格书 V1.1

**Document Type:** Data Specification
**Product:** 2K Build Scout
**Version:** V1.1
**Status:** Final / Ready for Implementation
**Target Game Version:** NBA 2K27
**Future Versions:** NBA 2K26 / NBA 2K28 / …
**Last Updated:** 2026-08-27

---

# 1. 数据体系定位

2K Build Scout 不是简单的：

> “收集几个 NBA 2K Build，然后让用户选择。”

而是建立一套：

> **Game Version → Evidence → Research Card → Recommendation Rule → Planner Result**

的数据链路。

最终用户看到的只是：

```text
用户输入
↓
Position
Mode
Priority
↓
Planner Rule
↓
Build Direction
↓
Why this direction?
↓
Strengths / Trade-offs
↓
Evidence
```

但后台必须能够回答：

> 这个推荐为什么出现？

以及：

> 这个推荐依据的是什么版本的 NBA 2K？

---

# 2. 最核心的数据原则

## 2.1 年份必须是一级数据维度

所有与游戏机制、Build、属性、Badge、Animation、Requirement相关的数据，必须绑定：

```text
game_version
```

例如：

```text
NBA2K26
NBA2K27
NBA2K28
```

不能出现：

```text
Build Direction = Defensive Anchor
```

但不知道它属于哪个游戏版本。

正确：

```text
NBA2K27
    └── Defensive Anchor
```

未来：

```text
NBA2K28
    └── Defensive Anchor
```

即使名称相同，也必须视为**两个独立数据对象**。

---

# 3. 为什么必须这样设计

NBA 2K是年度迭代产品。

假设：

```text
NBA2K27
Defensive Anchor
```

在2K27中成立。

到了2K28：

* Builder规则可能改变
* 属性成本可能改变
* Badge门槛可能改变
* 身高限制可能改变
* 动画Requirement可能改变
* Meta可能改变

所以不能简单覆盖：

```text
BD-006
```

而应该：

```text
BD-006-2K27
BD-006-2K28
```

或者使用：

```text
card_id = BD-006
game_version = NBA2K27
```

通过组合键区分。

**原则：历史数据永不覆盖。**

---

# 4. 数据层级

MVP采用五层数据结构：

```text
Game Version
      ↓
Research Card
      ↓
Evidence
      ↓
Planner Rule
      ↓
Planner Result
```

另外增加：

```text
Source
Verification
```

用于支撑 Evidence。

整体结构：

```text
                    Game Version
                         │
              ┌──────────┴──────────┐
              ↓                     ↓
        Research Card          Rule Dataset
              │                     │
              ↓                     ↓
           Evidence             Direction
              │
              ↓
            Source
```

---

# 5. Game Version 数据表

这是整个数据体系的根。

## 5.1 Game Version

```json
{
  "id": "nba2k27",
  "display_name": "NBA 2K27",
  "year": 2026,
  "status": "early_access",
  "release_date": "2026-08-26",
  "is_current": true
}
```

---

## 5.2 字段定义

| 字段           | 类型       | 必填 | 说明                                             |
| ------------ | -------- | -: | ---------------------------------------------- |
| id           | string   |  是 | `nba2k27`                                      |
| display_name | string   |  是 | NBA 2K27                                       |
| year         | integer  |  是 | 2026                                           |
| status       | enum     |  是 | prelaunch / early_access / released / archived |
| release_date | date     |  否 | 正式日期                                           |
| is_current   | boolean  |  是 | 当前版本                                           |
| created_at   | datetime |  是 | 创建时间                                           |
| updated_at   | datetime |  是 | 更新时间                                           |

---

# 6. 版本状态

统一：

```text
prelaunch
early_access
released
archived
```

例如：

```text
NBA2K27
status = early_access
```

等正式发售：

```text
status = released
```

2K28上线：

```text
NBA2K27 → archived
NBA2K28 → current
```

但：

**NBA2K27数据不能删除。**

---

# 7. Research Card

Research Card 是 MVP 最重要的数据对象。

它不是：

> “一个Build推荐”

而是：

> **一个经过研究、有证据、有适用场景、有Trade-off的Build方向。**

---

# 8. Research Card 数据结构

```json
{
  "id": "BD-006",
  "game_version": "nba2k27",
  "position": "C",
  "mode": "Rec",
  "priorities": [
    "Rebounding",
    "Defense"
  ],
  "direction": "Defensive Anchor",
  "who_is_it_for": "...",
  "priorities_explained": "...",
  "strengths": [],
  "trade_offs": [],
  "evidence_ids": [],
  "verification_status": "Pending",
  "confidence": "Medium-High",
  "display_priority": 0,
  "is_recommendable": true,
  "is_active": true
}
```

---

# 9. Research Card 字段规范

| 字段                   | 类型      | 必填 |
| -------------------- | ------- | -: |
| id                   | string  |  是 |
| game_version         | FK      |  是 |
| position             | enum    |  是 |
| mode                 | enum    |  是 |
| priorities           | array   |  是 |
| direction            | string  |  是 |
| who_is_it_for        | text    |  是 |
| priorities_explained | text    |  是 |
| strengths            | array   |  是 |
| trade_offs           | array   |  是 |
| evidence_ids         | array   |  是 |
| verification_status  | enum    |  是 |
| confidence           | enum    |  是 |
| display_priority     | integer |  是 |
| is_recommendable     | boolean |  是 |
| is_active            | boolean |  是 |
| notes                | text    |  否 |
| last_verified        | date    |  是 |

---

# 10. Position 枚举

MVP：

```text
PG
SG
SF
PF
C
```

另外：

```text
NOT_SURE
```

统一使用：

```json
"position": "PG"
```

而不是：

```text
Point Guard
point_guard
PG / Point Guard
```

避免数据不一致。

---

# 11. Mode 枚举

MVP：

```text
REC
PARK
MYCAREER
NOT_SURE
```

但当前 Research Card 不要求覆盖所有 Mode。

例如：

```text
SG + Park
```

可以有数据。

但：

```text
SG + MyCareer
```

如果没有可信证据：

**不要创建假卡。**

---

# 12. Priority 枚举

建议统一：

```text
SHOOTING
PLAYMAKING
BALL_HANDLING
DEFENSE
PERIMETER_DEFENSE
INTERIOR_DEFENSE
REBOUNDING
FINISHING
```

MVP前端可以显示：

```text
Shooting
Playmaking
Defense
Rebounding
```

后台使用标准枚举。

---

# 13. Direction 命名规范

Direction不是具体Build数值。

例如：

```text
Scoring Playmaker
Two-Way Wing
Defensive Anchor
Shot-Creating Guard
```

而不是：

```text
99 Three Point Build
6'7 Meta Build
Best Build
99 Overall Build
```

原因：

MVP验证的是：

> **“用户是否需要Build决策方向”**

而不是：

> “我们是否已经拥有完整Build数据库”。

---

# 14. Research Card 当前正式数据

当前建议冻结为：

| ID     | Position | Mode | Priority                 | Direction           | 状态  |
| ------ | -------- | ---- | ------------------------ | ------------------- | --- |
| BD-001 | PG       | Rec  | Shooting + Playmaking    | Scoring Playmaker   | 推荐  |
| BD-003 | SG       | Park | Shooting + Ball Handling | Shot-Creating Guard | 推荐  |
| BD-004 | SF       | Rec  | Defense + Shooting       | Two-Way Wing        | 推荐  |
| BD-005 | PF       | Rec  | Defense + Rebounding     | Defensive Big       | 不推荐 |
| BD-006 | C        | Rec  | Rebounding + Defense     | Defensive Anchor    | 推荐  |

BD-002：

**永久从当前推荐数据集中移除。**

---

# 15. BD-002处理原则

BD-002不是：

```text
Unverified
```

而是：

```text
Removed
```

原因：

> 当前2K27证据出现方向性冲突，现有资料将高专精Lockdown方向更多指向SG/SF，而非PG。

因此不能：

```text
PG + Defense + Playmaking
↓
Two-Way Guard
```

作为默认推荐。

如果未来发现新的独立证据，可以：

```text
Removed
↓
重新Research
↓
生成新Card
```

但不能直接恢复旧卡。

---

# 16. BD-005处理原则

BD-005：

```text
verification_status = Pending
confidence = Low-Medium
is_recommendable = false
```

即：

> 数据库可以保存，但Planner不能主动推荐。

它只能出现在：

```text
Closest Directions
```

等弱参考位置。

---

# 17. Evidence 数据

Evidence必须独立于 Research Card。

因为：

一个方向可能有：

```text
Evidence A
Evidence B
Evidence C
```

未来某个Evidence失效：

不能删除Research Card。

只需要：

```text
Evidence status → invalid
```

重新计算Confidence。

---

# 18. Evidence 数据结构

```json
{
  "id": "EV-0027-001",
  "game_version": "nba2k27",
  "card_id": "BD-004",
  "source_type": "CREATOR",
  "source_name": "Example Creator",
  "url": "https://...",
  "title": "...",
  "published_at": "2026-08-26",
  "retrieved_at": "2026-08-27",
  "evidence_summary": "...",
  "supports": [
    "Two-Way Wing",
    "Defense",
    "Shooting"
  ],
  "verification_status": "Pending",
  "confidence": "Medium",
  "is_active": true
}
```

---

# 19. Evidence Source Type

统一枚举：

```text
OFFICIAL
COMMUNITY
CREATOR
TESTING
EDITORIAL
TOOL
```

注意：

`TOOL`与`COMMUNITY`可以同时存在。

例如：

NBA2KLab：

```text
source_type = TOOL
```

---

# 20. Path A / Path B 对Evidence的影响

## Path A：实机可用

允许：

```text
OFFICIAL
COMMUNITY
CREATOR
TESTING
EDITORIAL
TOOL
```

---

## Path B：Pre-launch MVP

禁止：

```text
TESTING
```

Research Card不得出现：

```json
{
  "source_type": "TESTING"
}
```

否则属于数据违规。

---

# 21. Verification Status

正式枚举：

```text
VERIFIED
PENDING
UNVERIFIED
CONFLICTED
```

---

# 22. 四种状态含义

## VERIFIED

有足够可靠证据支持。

例如：

```text
官方资料
+
实机测试
```

或者：

```text
多个独立可靠来源
+
方向一致
```

---

## PENDING

方向基本成立，但仍等待进一步确认。

当前2K27 Early Access阶段：

**这是最常见状态。**

例如：

```text
2个独立Creator来源
方向一致
但缺少正式游戏全量验证
```

---

## UNVERIFIED

目前没有足够可靠证据。

只能：

```text
内部保留
```

不能作为：

```text
Primary Recommendation
```

---

## CONFLICTED

出现明显冲突：

```text
Source A → 推荐方向A
Source B → 推荐方向B
```

不能假装：

```text
大家都这么认为
```

必须明确：

> Evidence is currently inconsistent.

---

# 23. Conflicted 展示规则

如果Planner命中：

```text
CONFLICTED
```

不得正常显示：

> Recommended Build

而应该：

```text
Confidence: Low

Evidence is currently inconsistent.
See supporting evidence.
```

并：

**降低视觉优先级。**

同时：

```text
CTA：
See supporting evidence
```

而不是：

```text
Build This
```

---

# 24. Confidence

正式固定三档：

```text
HIGH
MEDIUM
LOW
```

不要出现：

```text
Medium-High
Low-Medium
Very High
Strong
Medium Strong
```

如果当前数据存在：

```text
Medium-High
```

在数据库迁移时统一映射：

```text
Medium-High → MEDIUM
Low-Medium → LOW
```

这样前端不会出现一堆不同表达。

---

# 25. Evidence 与 Confidence关系

Confidence不是主观感觉。

建议规则：

### High

```text
≥2个独立可靠来源
+
方向一致
+
至少一个强证据
```

例如：

```text
Official + Testing
```

或者：

```text
Tool + Creator
```

---

### Medium

```text
≥2个来源
+
方向基本一致
+
但缺乏实机/官方确认
```

---

### Low

```text
单一来源
```

或者：

```text
来源之间存在明显差异
```

或者：

```text
推断成分较高
```

---

# 26. Evidence数量门槛

MVP不是：

> 每个Card必须两个Evidence。

而是：

### 推荐Card

最低：

```text
1个可靠Evidence
```

理想：

```text
≥2个独立Evidence
```

但如果只有1个来源：

必须：

```text
Confidence = LOW
```

且需要Product Owner决定是否上线。

---

# 27. “独立来源”定义

以下不能算两个独立来源：

```text
网站A引用网站B
```

或者：

```text
Creator A
Creator A的视频+博客
```

应尽量：

```text
Creator A
+
Tool B
```

或者：

```text
Creator A
+
Community B
```

---

# 28. Evidence URL规则

每个Evidence必须：

```text
url
source_name
title
retrieved_at
```

禁止：

```text
猜URL
```

禁止：

```text
根据网站结构自己拼URL
```

禁止：

```text
没有打开过就填写URL
```

---

# 29. Evidence摘要规则

不能直接写：

> “这个Build很好。”

必须记录：

> **来源到底支持了什么。**

例如：

```text
Source indicates that 6'7-6'8 two-way wings
provide a balanced combination of shooting,
defense and versatility.
```

而不是：

```text
This is the best SF build.
```

---

# 30. Research Card生成原则

Research Card：

```text
Evidence
↓
Research interpretation
↓
Direction
```

不能：

```text
先想一个Build
↓
再找证据证明它
```

这是整个数据库最重要的防偏差规则。

---

# 31. Planner Rule 数据

Planner Rule 是：

> “什么用户输入 → 哪个Research Card”

而不是：

> “什么用户输入 → AI生成一个Build”。

---

# 32. Rule结构

```json
{
  "id": "RULE-001",
  "game_version": "nba2k27",
  "position": "PG",
  "mode": "REC",
  "priorities_include": [
    "SHOOTING",
    "PLAYMAKING"
  ],
  "direction_id": "BD-001",
  "priority": 100,
  "is_active": true
}
```

---

# 33. 当前正式Rule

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

BD-005：

```text
不进入默认Rule。
```

---

# 34. Not Sure处理

这是MVP必须明确的。

## Position = Not sure

不直接创造：

```text
Balanced Shooter
Balanced Defender
```

因为这些本身没有Research Card。

而是：

```text
重新引导
```

文案：

> Pick the position you expect to play most often. We'll give you a more relevant direction.

---

# 35. Mode = Not sure

如果Position确定：

```text
Mode = Not sure
↓
默认使用Rec
```

原因：

> Rec是当前证据覆盖最完整的大众模式。

但页面必须告诉用户：

> We used Rec as the default because it's currently the best-supported mode in our research.

---

# 36. Position + Mode都Not sure

不要推荐。

显示：

> Pick a position first. We'll give you a more relevant direction.

---

# 37. 没有匹配Rule怎么办

例如：

```text
PF + Park + Shooting
```

当前没有对应Research Card。

不能：

```text
AI生成一个
```

不能：

```text
随便推荐BD-004
```

应该：

```text
No confident direction yet.
```

然后：

```text
Closest Directions
```

展示1-2个相关方向。

---

# 38. Closest Direction

匹配逻辑优先级：

```text
同Position
>
同Mode
>
相同Priority
>
Confidence
```

例如：

```text
PF + Rec + Shooting
```

可能展示：

```text
Two-Way Wing
```

但必须明确：

> Closest researched direction

而不是：

> Recommended for PF

---

# 39. Planner Result 数据

用户每次完成Planner后，可以生成：

```json
{
  "id": "PR-000001",
  "game_version": "nba2k27",
  "position": "SF",
  "mode": "REC",
  "priorities": [
    "DEFENSE",
    "SHOOTING"
  ],
  "direction_id": "BD-004",
  "result_status": "RECOMMENDED",
  "created_at": "2026-08-27T10:30:00Z"
}
```

---

# 40. Result Status

```text
RECOMMENDED
FALLBACK
NO_CONFIDENT_MATCH
CONFLICTED
```

---

# 41. 为什么必须记录Planner Result

为了后续分析：

```text
用户最常选什么？
↓
什么组合最多？
↓
什么组合没有答案？
↓
哪些推荐被点击？
↓
哪些推荐没人行动？
```

例如：

```text
SF + Rec + Defense + Shooting
```

出现100次。

但：

```text
PF + Rec + Defense + Rebounding
```

出现80次。

这就告诉我们：

> BD-005虽然现在证据不够，但用户需求可能非常真实。

这会成为Phase 1 Research优先级。

---

# 42. Recommendation Action

Planner输出后：

```text
Recommendation
↓
Next Step
```

用户点击：

```text
See supporting evidence
Explore direction
View guide
```

记录：

```json
{
  "result_id": "PR-000001",
  "action": "SEE_EVIDENCE",
  "created_at": "..."
}
```

---

# 43. Analytics事件

MVP至少记录：

```text
planner_view
planner_start
planner_question_answered
planner_completed
recommendation_view
evidence_view
next_step_click
planner_restart
```

---

# 44. 核心指标

## Completed Build Decisions

定义：

> 完成全部Planner问题并成功获得结果的用户次数。

它是：

**使用量指标。**

---

## Recommendation Action Rate

定义：

```text
Next Step Click
÷
Completed Build Decisions
```

它是：

**价值验证指标。**

Day 7汇报：

> **Action Rate作为核心价值证据。**

Completed Decisions只是说明：

> 有多少人真正使用了工具。

---

# 45. Search数据

Search与Planner数据必须分开。

记录：

```text
impressions
clicks
CTR
ranking
indexed_pages
```

但MVP阶段：

**不设置Search硬性KPI。**

原因：

> 新站SEO存在冷启动周期。

因此：

```text
Search低
≠
Planner没有需求
```

只能说明：

```text
SEO尚未验证。
```

---

# 46. SEO数据版本化

URL采用：

```text
/2k26/...
/2k27/...
/2k28/...
```

例如：

```text
/2k27/builder
/2k27/builder-app
```

未来：

```text
/2k28/builder
/2k28/builder-app
```

---

# 47. 品牌与数据必须分离

品牌：

```text
2K Build Scout
```

永远不改成：

```text
2K27 Build Scout
```

产品：

```text
2K Build Scout
```

数据：

```text
NBA2K27
```

URL：

```text
/2k27/
```

这是整个系统支持年度迁移的关键。

---

# 48. 2K28迁移机制

2K28发布时：

### 第一步

创建：

```text
nba2k28
```

---

### 第二步

复制：

```text
Research Card schema
Planner Rule schema
Evidence schema
```

不是复制旧数据直接上线。

---

### 第三步

把2K27方向作为：

```text
Research Candidate
```

例如：

```text
Defensive Anchor
```

进入：

```text
2K28 Research Queue
```

---

### 第四步

重新验证：

```text
Evidence
Direction
Trade-offs
Rules
```

---

### 第五步

确认后：

```text
is_active = true
```

---

# 49. 2K27与2K28绝对不能共享的字段

以下内容必须重新验证：

```text
Attribute Requirements
Badge Requirements
Animation Requirements
Height
Weight
Wingspan
Build Cost
Cap Breaker
Takeover
Badge Threshold
Meta Claims
```

即使名字一样，也不能复制。

---

# 50. 可以复用的内容

以下可以作为模板：

```text
Who is it for
Strengths
Trade-offs
Research Card结构
Evidence结构
Planner交互
Rule Engine结构
数据分析模型
```

但：

**具体内容仍需重新验证。**

---

# 51. Data Lifecycle

每条数据都应该经历：

```text
Candidate
   ↓
Research
   ↓
Evidence Collection
   ↓
Review
   ↓
Pending
   ↓
Verified
   ↓
Active
```

或者：

```text
Candidate
   ↓
Insufficient Evidence
   ↓
Unverified
```

或者：

```text
Research
   ↓
Conflicting Evidence
   ↓
Conflicted
```

或者：

```text
Research
   ↓
Contradictory Evidence
   ↓
Removed
```

---

# 52. 数据状态不能混用

例如：

```text
is_active = false
```

不等于：

```text
Unverified
```

一个Card可以：

```text
verification_status = Pending
is_active = true
is_recommendable = true
```

例如当前BD-001。

---

# 53. 三个字段分别解决什么问题

### verification_status

回答：

> 证据目前是什么状态？

### confidence

回答：

> 我们对这个方向有多大把握？

### is_recommendable

回答：

> Planner现在能不能主动推荐？

这三个字段必须独立。

---

# 54. 当前4条正式推荐

MVP真正进入Planner：

```text
BD-001
BD-003
BD-004
BD-006
```

其中：

### BD-004

```text
SF
Rec
Defense + Shooting
Two-Way Wing
Medium
Pending
Recommendable
```

### BD-006

```text
C
Rec
Rebounding + Defense
Defensive Anchor
Medium
Pending
Recommendable
```

这两个作为：

**MVP核心验证方向。**

---

# 55. BD-001

```text
PG
Rec
Shooting + Playmaking
Scoring Playmaker
Pending
Medium
Recommendable
```

Evidence：

```text
Creator
Creator
```

---

# 56. BD-003

```text
SG
Park
Shooting + Ball Handling
Shot-Creating Guard
Pending
Low
Recommendable
```

注意：

这个方向目前证据并不强。

因此：

> 可以上线测试需求，但不能包装成“最佳Build”。

---

# 57. BD-005

```text
PF
Rec
Defense + Rebounding
Defensive Big
Pending
Low
Not Recommendable
```

它的价值不是现在推荐用户，而是：

> **作为Research backlog和需求缺口。**

---

# 58. Research Backlog

以后所有没有达到标准的方向进入：

```text
Research Backlog
```

例如：

```text
PF + Rec + Defense + Rebounding
PG + Rec + Defense + Playmaking
SG + Rec + Shooting
PF + Park + Shooting
C + Rec + Shooting + Rebounding
```

根据用户实际Planner输入量排序。

---

# 59. Research Priority

建议计算：

```text
Research Priority
=
User Demand
×
Evidence Gap
×
Business Value
```

简单MVP阶段可以直接：

```text
Missing Rule Requests
```

排序。

---

# 60. 不允许出现的数据

以下内容禁止进入Production：

### 1. 虚构Evidence

```text
不存在的网站
```

### 2. 虚构Testing

```text
没有实机测试
```

却写：

```text
Tested in-game
```

### 3. 虚构Official

没有官方来源：

```text
Evidence Source = Official
```

禁止。

### 4. 虚构属性

例如：

```text
93 3PT
92 Ball Handle
87 Perimeter Defense
```

如果没有可靠来源：

**不得写成事实。**

---

# 61. 禁止的营销语言

在Research Card中禁止：

```text
Best Build
Meta Build
Guaranteed
OP
Broken
Must Use
Best in 2K27
```

除非有充分证据，而且产品策略允许使用。

MVP默认：

**不用。**

---

# 62. 推荐使用的语言

使用：

```text
A strong option for...
A direction worth considering...
Best suited for...
Trade-off:
Evidence suggests...
Currently supported by...
```

中文内部数据也保持：

> “适合……的玩家”

而不是：

> “这是最强Build”。

---

# 63. 数据库推荐表结构

MVP可以采用：

```text
game_versions
research_cards
evidences
sources
planner_rules
planner_results
planner_actions
research_backlog
```

---

# 64. 表关系

```text
game_versions
      │
      ├──────────────┐
      ↓              ↓
research_cards    planner_rules
      │              │
      ↓              ↓
  evidences      directions
      │
      ↓
   sources
```

Planner：

```text
planner_results
      │
      ↓
planner_actions
```

---

# 65. 最小数据库Schema

```sql
game_versions
research_cards
evidences
planner_rules
planner_results
planner_actions
```

MVP不需要一开始做复杂CMS。

---

# 66. MVP数据量

不要追求：

```text
100个Build
```

也不要追求：

```text
1000个Build
```

MVP目标：

```text
4个正式推荐方向
+
1个弱参考方向
+
完整Evidence链
+
完整Rule链
```

核心是验证：

> 用户到底需不需要这个Decision Layer。

---

# 67. MVP数据验收标准

上线前必须满足：

### Game Version

* [x] NBA2K27存在
* [x] version独立
* [x] status正确

### Research Card

* [x] ≥4个可推荐Card
* [x] 每个都有game_version
* [x] 每个都有Evidence
* [x] 每个都有Trade-off
* [x] 每个都有Confidence

### Evidence

* [x] URL真实
* [x] 来源可访问
* [x] Evidence与Card匹配
* [x] 没有虚构Testing
* [x] Path B禁止Testing

### Planner

* [x] 4条正式Rule
* [x] Not sure有明确处理
* [x] 无匹配组合有兜底
* [x] BD-005不进入默认Rule
* [x] BD-002不存在于Production Rule

---

# 68. Data Definition of Done

一条Research Card只有同时满足：

```text
Game Version明确
+
Position明确
+
Mode明确
+
Priority明确
+
Direction明确
+
Who is it for明确
+
Strengths明确
+
Trade-offs明确
+
Evidence存在
+
Verification Status明确
+
Confidence明确
+
Recommendable状态明确
```

才允许进入Production。

---

# 69. Data Quality Gate

任何一条数据出现：

```text
URL无法访问
来源无法确认
Evidence与结论不一致
版本不明确
实际测试不存在
属性没有来源
Conflicted却标Verified
```

自动：

```text
Reject
```

不得上线。

---

# 70. 2K28迁移的最终原则

以后每年只需要做：

```text
复制Schema
      ↓
创建新Game Version
      ↓
重新Research
      ↓
重新Evidence
      ↓
重新Review
      ↓
重新生成Rules
```

而不是：

```text
删除2K27
↓
把2K27改成2K28
```

**永远不要覆盖历史版本。**

---

# 71. 最终数据架构

最终我们实际上在建设的是：

```text
                 2K Build Scout
                       │
          ┌────────────┴────────────┐
          ↓                         ↓
      NBA 2K27                  NBA 2K28
          │                         │
    ┌─────┴─────┐             ┌─────┴─────┐
    ↓           ↓             ↓           ↓
Research     Evidence      Research     Evidence
Cards        Sources       Cards        Sources
    │                         │
    └──────────┐   ┌──────────┘
               ↓   ↓
             Rules
               ↓
             Planner
               ↓
             Result
               ↓
             Action
               ↓
             Analytics
```

这套结构最大的价值是：

> **今年验证的是2K27，明年积累的是2K28，而不是重新做一个网站。**

---

# 72. 当前V1.1冻结数据

### Production

```text
BD-001
BD-003
BD-004
BD-006
```

### Research / Reference

```text
BD-005
```

### Removed

```text
BD-002
```

### Planner

```text
4 Rules
```

### Fallback

```text
Not sure → Re-select
Mode Not sure → Rec fallback
No Rule → Closest Directions
Conflicted → Evidence warning
```

---

# 73. 给开发团队的最简版本

如果开发人员只记住下面这10条，就不会把产品做偏：

```text
1. 所有游戏数据必须带 game_version。

2. 2K27 和未来2K28绝不能混数据。

3. Research Card ≠ 具体Build，而是Build方向。

4. 每个方向必须能追溯到Evidence。

5. Evidence不足就Pending/Unverified，不准编。

6. Conflicted不能当正常推荐。

7. BD-002删除，BD-005不进入默认推荐。

8. Not sure不能凭空生成Balanced Build。

9. 没有Rule就显示Closest Directions，而不是AI瞎推荐。

10. 2K28上线时复制结构、重新验证数据，绝不覆盖2K27。
```

---

# 74. V1.1最终目标

这份数据规格书并不是为了让MVP拥有“很多Build”。

真正目标是建立一个最小但可信的：

> **Build Decision Dataset**

让2K Build Scout能够完成：

```text
用户输入
   ↓
结构化理解
   ↓
证据支持的方向判断
   ↓
明确Trade-off
   ↓
展示证据
   ↓
用户做决定
   ↓
记录行为
   ↓
反过来告诉我们下一批Research应该做什么
```

这才是MVP真正要验证的产品闭环。

**一句话定义：**

> **2K Build Scout的数据不是“Build大全”，而是一套按游戏版本隔离、由证据驱动、可追溯、可解释、可持续迭代的 Build Decision 数据库。**
