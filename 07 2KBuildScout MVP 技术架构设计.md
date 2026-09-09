
# 《2KBuildScout MVP 技术架构设计 V1.0》

**项目：2KBuildScout**
**域名：2kbuildscout.com**
**版本：V1.0**
**定位：NBA 2K Build Decision Tool**
**当前目标版本：NBA 2K27**
**架构原则：Year-Agnostic、Data-Driven、Rule-Based、Evidence-First**

---

# 1. 技术架构目标

2KBuildScout MVP 不是要做一个完整的 NBA 2K Builder，也不是做一个 AI 聊天机器人。

MVP 只解决一个核心问题：

> **用户告诉我们“我打什么位置、玩什么模式、最看重什么”，系统给出一个有证据、有取舍说明的 Build Direction。**

核心链路：

```text
用户进入网站
     ↓
选择 NBA 2K 游戏版本
     ↓
选择 Position
     ↓
选择 Mode
     ↓
选择 Priority
     ↓
Rule Engine
     ↓
匹配 Research Card
     ↓
Evidence / Confidence 校验
     ↓
生成 Recommendation
     ↓
Why this direction
Strengths
Trade-offs
Evidence
     ↓
Next Step
```

---

# 2. MVP 技术范围

## 2.1 必须实现

| 模块                    | MVP |
| --------------------- | --- |
| 首页                    | ✅   |
| Game Version 选择       | ✅   |
| Build Planner         | ✅   |
| Position              | ✅   |
| Mode                  | ✅   |
| Priority              | ✅   |
| Rule Engine           | ✅   |
| Research Card         | ✅   |
| Evidence 展示           | ✅   |
| Confidence            | ✅   |
| Trade-offs            | ✅   |
| Recommendation Result | ✅   |
| Next Step             | ✅   |
| 基础 FAQ                | ✅   |
| Analytics             | ✅   |
| SEO 基础能力              | ✅   |
| 2K27 数据               | ✅   |
| 2K26 数据结构             | ✅   |
| 2K28 数据结构             | ✅   |

## 2.2 MVP 暂不实现

| 功能                     | MVP |
| ---------------------- | --- |
| 完整属性点计算器               | ❌   |
| Badge Calculator       | ❌   |
| Animation Requirements | ❌   |
| VC Cost Calculator     | ❌   |
| MyPLAYER Builder       | ❌   |
| AI Chat                | ❌   |
| 自然语言 Build Assistant   | ❌   |
| 用户账号                   | ❌   |
| 社区发帖                   | ❌   |
| 用户 Build 保存            | ❌   |
| 实时游戏数据抓取               | ❌   |
| 自动爬取 Reddit/YouTube    | ❌   |
| 自动生成 Research Card     | ❌   |

这些属于 Phase 2+。

---

# 3. 最重要的架构原则：版本隔离

这是整个系统最重要的技术设计之一。

**绝对不能把 NBA 2K27 写死在代码里面。**

错误方式：

```javascript
if (position === "SF") {
   return "NBA 2K27 Two-Way Wing";
}
```

正确方式：

```javascript
findRecommendation({
  gameVersion: "2K27",
  position: "SF",
  mode: "Rec",
  priorities: ["Defense", "Shooting"]
});
```

系统最终返回：

```text
BD-004
```

然后再根据：

```text
2K27
+
BD-004
```

读取对应 Research Card。

---

# 4. 数据层设计

推荐采用：

```text
Database
   │
   ├── game_versions
   │
   ├── research_cards
   │
   ├── evidence_sources
   │
   ├── planner_rules
   │
   ├── fallback_rules
   │
   └── site_content
```

---

# 5. Game Version 数据模型

核心表：

```text
game_versions
```

字段：

| 字段           | 类型       | 说明                      |
| ------------ | -------- | ----------------------- |
| id           | string   | 唯一ID                    |
| slug         | string   | 2k27                    |
| name         | string   | NBA 2K27                |
| year         | integer  | 2027                    |
| status       | enum     | active/archive/upcoming |
| release_date | date     | 发售日期                    |
| is_default   | boolean  | 是否默认版本                  |
| created_at   | datetime | 创建时间                    |
| updated_at   | datetime | 更新时间                    |

例如：

```json
{
  "id": "2k27",
  "slug": "2k27",
  "name": "NBA 2K27",
  "year": 2027,
  "status": "active",
  "is_default": true
}
```

---

# 6. Research Card 数据模型

Research Card 是整个产品的核心数据资产。

推荐：

```text
research_cards
```

核心字段：

```json
{
  "id": "BD-004",
  "game_version": "2k27",
  "position": "SF",
  "mode": "Rec",
  "priorities": [
    "Defense",
    "Shooting"
  ],
  "direction": "Two-Way Wing",

  "who_is_it_for": "...",

  "priorities_description": [
    "Perimeter Defense",
    "Shooting"
  ],

  "strengths": [
    "...",
    "..."
  ],

  "trade_offs": [
    "...",
    "..."
  ],

  "evidence_sources": [],

  "verification_status": "Pending",

  "confidence": "Medium-High",

  "is_recommendable": true,

  "display_priority": 0,

  "last_verified": "2026-08-27"
}
```

---

# 7. Verification Status

必须严格使用固定枚举。

```text
Verified
Pending
Unverified
Conflicted
```

禁止开发人员自行增加：

```text
Almost Verified
Probably Verified
Strong
Very Strong
Maybe
```

---

# 8. Confidence

统一三档：

```text
High
Medium
Low
```

如果业务需要：

```text
Medium-High
Low-Medium
```

建议技术层面不要把它做成自由文本。

推荐：

```text
HIGH
MEDIUM
LOW
```

UI 再负责转换成：

```text
High Confidence
Medium Confidence
Low Confidence
```

---

# 9. Evidence 数据模型

不要把 URL 直接硬编码在页面组件中。

应该独立：

```text
evidence_sources
```

例如：

```json
{
  "id": "EV-0041",
  "type": "Creator",
  "title": "NBA 2K27 Best Builds",
  "url": "...",
  "source_name": "...",
  "published_date": "...",
  "accessed_date": "2026-08-27",
  "status": "active"
}
```

Research Card 通过 ID关联：

```text
BD-004
   ↓
EV-0041
EV-0042
```

这样以后来源失效，可以直接修改 Evidence，而不用修改 Research Card。

---

# 10. Evidence Source 类型

统一枚举：

```text
Official
Community
Creator
Testing
Editorial
Tool
```

注意：

### Path A

允许：

```text
Official
Community
Creator
Testing
Editorial
Tool
```

### Path B

禁止：

```text
Testing
```

因为没有真实设备/游戏验证时，不能把内容包装成实测。

---

# 11. Planner Rule Engine

MVP 不使用 AI。

使用：

```text
Deterministic Rule Engine
```

输入：

```json
{
  "gameVersion": "2k27",
  "position": "SF",
  "mode": "Rec",
  "priorities": [
    "Defense",
    "Shooting"
  ]
}
```

匹配：

```text
2K27
+
SF
+
Rec
+
Defense
+
Shooting
```

输出：

```text
BD-004
```

---

# 12. Rule 数据结构

```json
{
  "id": "RULE-004",
  "game_version": "2k27",
  "position": "SF",
  "mode": "Rec",
  "priorities_include": [
    "Defense",
    "Shooting"
  ],
  "direction_id": "BD-004",
  "enabled": true
}
```

---

# 13. Rule Engine 匹配优先级

建议采用：

```text
Exact Match
      ↓
Partial Match
      ↓
Fallback
      ↓
No Recommendation
```

例如：

```text
SF
Rec
Defense + Shooting
```

直接：

```text
BD-004
```

如果：

```text
SF
Rec
Defense + Rebounding
```

没有完全匹配：

```text
不要编一个新的 Build Direction
```

而是进入：

```text
Closest Directions
```

---

# 14. Not Sure 处理

这是必须固定的逻辑。

## Position = Not sure

不要生成：

```text
Balanced Build
```

因为没有对应 Research Card。

直接：

```text
Pick the position you expect to play most often.
```

然后返回 Position。

---

## Mode = Not sure

如果 Position 已确定：

```text
Default Mode = Rec
```

原因：

> Rec 是目前 MVP 证据覆盖最完整的模式。

---

## Position + Mode 都 Not sure

不推荐。

直接：

```text
Choose a position first
```

---

# 15. 没有匹配规则怎么办

系统返回：

```json
{
  "status": "no_direct_recommendation",
  "message": "We don't have a confident direction for this combination yet.",
  "alternatives": []
}
```

如果有相邻方向：

```json
{
  "alternatives": [
    "BD-004",
    "BD-006"
  ]
}
```

但必须标明：

```text
Closest direction
```

而不是：

```text
Recommended build
```

---

# 16. Research Card 推荐过滤

Rule Engine 匹配到 Research Card 后，还要进行第二次检查：

```text
is_recommendable
```

例如：

```text
BD-005
```

虽然存在：

```text
Research Card = true
```

但是：

```text
is_recommendable = false
```

那么：

```text
不能作为 Planner 默认结果
```

只能：

```text
Closest direction
```

---

# 17. Conflicted 处理

这是系统中的特殊状态。

如果：

```text
verification_status = Conflicted
```

Planner：

### 不直接推荐

优先寻找：

```text
Alternative Direction
```

如果不存在：

```text
显示方向
+
明显风险提示
```

例如：

```text
Information is currently inconsistent.

We found conflicting evidence around this direction,
so we're not treating it as a confident recommendation.
```

CTA：

```text
See supporting evidence
```

而不是：

```text
Build this
```

---

# 18. Pending 处理

```text
Pending
```

可以进入 Planner。

但必须：

```text
Confidence
+
Evidence
```

同时展示。

例如：

```text
Two-Way Wing

Medium-High Confidence

Evidence is based on multiple independent sources.
Some 2K27 details are still being validated.
```

禁止写：

```text
Best Build
#1 Build
Meta Build
Guaranteed
```

除非后续有足够证据。

---

# 19. 前端页面架构

推荐：

```text
/
│
├── /2k27
│
├── /2k27/builder
│
├── /2k27/builder-app
│
├── /2k27/guides
│
└── /2k27/...
```

但是：

**MVP 实际上线只做必要页面。**

推荐 MVP：

```text
/
├── /2k27/builder
└── /2k27/builder-app
```

Guides 暂时进入 Phase 1。

这样不会再次出现：

> Sitemap 有页面，但是 7 天计划没有对应开发任务。

---

# 20. 2K28 扩展

到了 NBA 2K28：

只需要新增：

```text
game_versions
```

然后新增：

```text
Research Cards
Planner Rules
Evidence
SEO Content
```

例如：

```text
2K27
 ├── BD-001
 ├── BD-003
 ├── BD-004
 └── BD-006

2K28
 ├── BD-101
 ├── BD-102
 ├── BD-103
 └── BD-104
```

前端代码基本不需要重写。

---

# 21. 推荐技术栈

如果目标是**快速上线 + SEO + 低运维成本**，建议：

```text
Frontend
Astro

UI
React / Islands
Tailwind CSS

Database
Cloudflare D1

Hosting
Cloudflare Pages / Workers

Analytics
GA4
Google Search Console

Version Control
GitHub

Data
JSON + D1
```

整体：

```text
              Cloudflare
                  │
        ┌─────────┴─────────┐
        │                   │
      Astro             Workers
        │                   │
        │                  D1
        │                   │
        └─────────┬─────────┘
                  │
             Research Data
                  │
       ┌──────────┼──────────┐
       │          │          │
   Research    Evidence    Rules
     Card       Source     Engine
```

---

# 22. 为什么推荐 D1

MVP 数据规模其实非常小。

第一阶段：

```text
Research Card
< 20
```

Rule：

```text
< 50
```

Evidence：

```text
< 100
```

所以完全没必要：

```text
PostgreSQL
Redis
Elasticsearch
Vector DB
```

D1 足够。

而且未来：

```text
2K27
2K28
2K29
```

即使增长到：

```text
10,000 Research Cards
```

对于这种查询量级也仍然非常轻。

---

# 23. 是否需要 CMS？

MVP：

**不建议上复杂 CMS。**

第一阶段可以：

```text
JSON
   ↓
Validation
   ↓
D1
```

例如：

```text
/data/research-cards/2k27.json
/data/rules/2k27.json
```

开发人员修改后：

```text
Git Commit
↓
CI Validation
↓
Deploy
```

这样更简单。

---

# 24. 数据校验机制

这一点非常重要。

每次部署前自动检查：

### Research Card

```text
id 必须唯一
game_version 必须存在
position 必须合法
mode 必须合法
confidence 必须合法
verification_status 必须合法
```

### Evidence

```text
URL 必须存在
type 必须合法
```

### Rule

```text
direction_id 必须存在
```

---

# 25. 数据完整性检查

例如：

```text
RULE-004
     ↓
BD-004
     ↓
Research Card不存在
```

应该：

```text
Build Failed
```

而不是上线后出现：

```text
推荐结果为空
```

---

# 26. URL 处理

Evidence URL 不能在前端随便拼接。

应该：

```text
Database
    ↓
Evidence
    ↓
Validated URL
    ↓
Frontend
```

同时对 URL 做：

```text
https only
valid hostname
```

校验。

---

# 27. SEO 架构

品牌：

```text
2KBuildScout
```

不要：

```text
2K27BuildScout
```

URL：

```text
2kbuildscout.com/2k27/builder
```

而不是：

```text
2kbuildscout.com/2k27-builder
```

未来：

```text
/2k26/builder
/2k27/builder
/2k28/builder
```

形成：

```text
Year
 ↓
Product
```

而不是：

```text
Product = Year
```

---

# 28. SEO Title

推荐：

```text
NBA 2K27 Build Planner | Find Your Build Direction | 2KBuildScout
```

而不是：

```text
NBA 2K27 Best Build
```

因为后者会直接进入：

```text
Best Build
```

的红海竞争。

---

# 29. SEO 两层策略

## Layer 1：Head Terms

例如：

```text
NBA 2K27 Builds
NBA 2K27 Best Builds
NBA 2K27 Build
```

MVP：

**只做入口覆盖，不作为核心 KPI。**

---

## Layer 2：Decision Intent

例如：

```text
what 2k27 build should I make
2k27 build for beginners
2k27 rec build
2k27 build decision
```

这是：

**2KBuildScout真正重点验证的搜索意图。**

---

# 30. Analytics 架构

MVP 必须埋点。

核心事件：

```text
planner_view
planner_start
planner_question_answered
planner_completed
recommendation_view
recommendation_action
evidence_open
alternative_clicked
```

---

# 31. Planner Funnel

最终形成：

```text
Landing
  ↓
Planner View
  ↓
Planner Start
  ↓
Q1
  ↓
Q2
  ↓
Q3
  ↓
Completed Decision
  ↓
Recommendation
  ↓
Next Step
```

---

# 32. 核心指标

## 使用量

```text
Completed Build Decisions
```

回答：

> 有多少人真正完成了产品。

---

## 价值指标

```text
Recommendation Action Rate
```

公式：

```text
点击 Next Step 用户
÷
完成 Planner 用户
```

这个是：

**MVP 最重要的产品价值指标。**

---

## Start Rate

```text
Planner Start
÷
/planner 页面有效访问
```

必须锁定这个分母。

---

# 33. KPI 初始假设

第一阶段：

| 指标          |    弱 |      中 |    强 |
| ----------- | ---: | -----: | ---: |
| Start Rate  |  <5% |  5-10% | >10% |
| Completion  | <20% | 20-40% | >40% |
| Action Rate | <10% | 10-25% | >25% |

注意：

> 以上全部只是 MVP 初始假设，不是行业基准。Phase 2 应根据真实数据重新校准。

---

# 34. Search KPI

MVP 阶段：

**不设硬阈值。**

观察：

```text
Impressions
Clicks
CTR
Indexed Pages
Ranking
```

原因：

> 新域名处于 SEO 冷启动阶段，7 天内 Search 数据不足以判断产品需求。

所以：

```text
Search低
≠
Planner失败
```

只能说明：

```text
SEO尚未验证
```

---

# 35. Error Handling

用户遇到任何异常：

不能出现：

```text
500
Internal Server Error
```

优先显示：

```text
We couldn't generate a confident direction yet.
```

然后：

```text
Try another combination
```

或者：

```text
Explore closest directions
```

---

# 36. 不允许出现的产品行为

这是开发验收重点。

### ❌ 编造推荐

没有 Rule：

```text
不能推荐
```

### ❌ 编造 Evidence

数据库没有：

```text
不能显示来源
```

### ❌ AI 自动补内容

MVP：

```text
禁止
```

### ❌ Pending 写成 Verified

禁止。

### ❌ Unverified 作为强推荐

禁止。

### ❌ Conflicted 作为 Best Build

禁止。

---

# 37. 性能要求

MVP目标：

```text
LCP < 2.5s
```

理想：

```text
LCP < 2.0s
```

Planner：

```text
用户点击 → Recommendation
< 500ms
```

因为：

```text
Rule Engine
+
D1 Query
```

不应该有复杂计算。

---

# 38. 移动端优先

NBA 2K玩家大量来自：

```text
Mobile
```

所以：

```text
Mobile First
```

优先级：

```text
Mobile
↓
Tablet
↓
Desktop
```

Planner 不应该做成：

```text
复杂表格
```

而应该：

```text
One Question
One Decision
One Screen
```

---

# 39. 前端组件

建议组件化：

```text
GameVersionSelector
PositionSelector
ModeSelector
PrioritySelector

ProgressBar

RecommendationCard

StrengthList
TradeoffList

EvidencePanel
ConfidenceBadge
VerificationBadge

NextStepCTA

AlternativeDirectionCard
```

---

# 40. Recommendation Card

核心 UI：

```text
Two-Way Wing

For:
Rec players who want...

Why this direction

✓ Defense
✓ Shooting

Strengths
...

Trade-offs
...

Evidence
2 independent sources

Confidence
Medium-High

Verification
Pending

[See supporting evidence]

[Explore next step]
```

---

# 41. API 设计

MVP不需要复杂 API。

核心接口：

```text
GET /api/game-versions
GET /api/research-cards/:id
POST /api/planner/recommend
GET /api/evidence/:id
```

其中：

```text
POST /api/planner/recommend
```

是核心。

---

# 42. Recommendation API

Request：

```json
{
  "game_version": "2k27",
  "position": "SF",
  "mode": "Rec",
  "priorities": [
    "Defense",
    "Shooting"
  ]
}
```

Response：

```json
{
  "status": "success",
  "direction_id": "BD-004",
  "direction": "Two-Way Wing",
  "verification_status": "Pending",
  "confidence": "Medium-High",
  "is_recommendable": true
}
```

---

# 43. API 不返回敏感内部字段

前端不需要看到：

```text
internal_notes
editor_notes
researcher_notes
source_internal_score
```

这些属于：

```text
Internal Data
```

前端只返回：

```text
Public Content
```

---

# 44. 管理方式

MVP阶段建议：

```text
GitHub
   ↓
JSON
   ↓
Validation Script
   ↓
D1 Seed
   ↓
Production
```

未来数据量增长后再考虑：

```text
Admin CMS
```

---

# 45. 开发目录结构

推荐：

```text
2kbuildscout/
│
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 2k27/
│   │   │   ├── builder.astro
│   │   │   └── builder-app.astro
│   │
│   ├── lib/
│   │   ├── planner/
│   │   │   ├── engine.ts
│   │   │   ├── matcher.ts
│   │   │   └── fallback.ts
│   │   │
│   │   ├── research/
│   │   ├── evidence/
│   │   └── analytics/
│   │
│   └── styles/
│
├── data/
│   ├── 2k27/
│   │   ├── research-cards.json
│   │   ├── rules.json
│   │   └── evidence.json
│   │
│   └── schema/
│
├── scripts/
│   ├── validate-data.ts
│   └── seed-db.ts
│
├── tests/
│   ├── planner/
│   └── data/
│
└── package.json
```

---

# 46. 自动化测试

MVP至少测试：

### Rule Test

```text
PG + Rec + Shooting + Playmaking
→ BD-001
```

### Rule Test

```text
SF + Rec + Defense + Shooting
→ BD-004
```

### Excluded Test

```text
BD-005
→ never default recommendation
```

### Not Sure Test

```text
Not sure position
→ reselect prompt
```

### No Match Test

```text
SG + Rec
→ no direct recommendation
```

---

# 47. Research Card 数据测试

例如：

```text
verification_status = Conflicted
```

必须：

```text
is_recommendable = false
```

否则：

```text
Build Error
```

同样：

```text
Unverified
+
is_recommendable = true
```

应该触发：

```text
Warning
```

而不是静默上线。

---

# 48. 安全与可靠性

MVP虽然简单，但仍然要：

```text
HTTPS
Security Headers
Input Validation
Rate Limiting
URL Validation
Database Access Control
```

尤其：

```text
Planner API
```

必须防止恶意大量请求。

---

# 49. 部署架构

推荐：

```text
GitHub
   ↓
GitHub Actions
   ↓
Data Validation
   ↓
Build
   ↓
Deploy
   ↓
Cloudflare
   ↓
2kbuildscout.com
```

数据库：

```text
Cloudflare D1
```

---

# 50. 环境

至少：

```text
Development
Staging
Production
```

禁止：

```text
本地直接修改生产数据库
```

---

# 51. MVP 技术 Definition of Done

### 产品

* [ ] 首页完成
* [ ] Game Version完成
* [ ] Planner完成
* [ ] Recommendation完成
* [ ] Evidence完成
* [ ] Next Step完成

### 数据

* [ ] 4个正式推荐 Research Card
* [ ] BD-002已删除
* [ ] BD-005保留但不进入默认推荐
* [ ] Evidence URL全部可追溯
* [ ] Verification Status合法
* [ ] Confidence统一

### 技术

* [ ] Rule Engine完成
* [ ] Fallback完成
* [ ] Not Sure逻辑完成
* [ ] Conflicted逻辑完成
* [ ] 数据Schema完成
* [ ] 自动Validation完成
* [ ] Analytics完成

### SEO

* [ ] 首页SEO
* [ ] 2K27 Builder SEO
* [ ] 2K27 Builder App SEO
* [ ] Sitemap
* [ ] Robots
* [ ] Canonical
* [ ] Search Console

### 质量

* [ ] Mobile测试
* [ ] Desktop测试
* [ ] Planner全流程测试
* [ ] 无Evidence伪造
* [ ] 无未验证内容包装成Verified
* [ ] 无AI生成推荐
* [ ] 无死链
* [ ] 无404关键页面

---

# 52. MVP 最终技术架构

最终可以浓缩成：

```text
                 2KBuildScout
                       │
                 2kbuildscout.com
                       │
                  Astro Frontend
                       │
          ┌────────────┴────────────┐
          │                         │
      Planner UI                SEO Pages
          │
          ↓
    Recommendation API
          │
          ↓
      Rule Engine
          │
    ┌─────┴─────┐
    ↓           ↓
Research      Rules
  Cards         │
    │           │
    └─────┬─────┘
          ↓
       Evidence
          │
          ↓
      Cloudflare D1
          │
     ┌────┴────┐
     ↓         ↓
 Analytics   Game Versions
```

---

# 53. 最重要的架构结论

这套技术架构真正要保护的不是“代码”。

而是下面这条产品原则：

> **2KBuildScout = 数据 + 证据 + 规则，而不是 AI 猜答案。**

所以整个系统必须做到：

```text
没有证据
    ↓
不推荐

证据冲突
    ↓
明确告诉用户

证据不足
    ↓
降低 Confidence

没有规则
    ↓
不编答案

2K27
    ↓
只是一个 Game Version

2K28
    ↓
新增一个 Game Version
```

最终形成：

```text
             2KBuildScout
                   │
       ┌───────────┴───────────┐
       │                       │
     2K26                    2K27
       │                       │
 Research Cards           Research Cards
 Rules                    Rules
 Evidence                 Evidence
       │                       │
       └───────────┬───────────┘
                   │
                 2K28
                   │
             同一套系统
```

**这才是我们现在选择 `2kbuildscout.com` 最大的技术价值：网站品牌、代码、数据模型和产品逻辑都不绑定某一代 NBA 2K，年份只是数据维度。**


