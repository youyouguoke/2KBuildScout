
# 《2KBuildScout MVP API 接口规格书 V1.0》

**项目：** 2KBuildScout
**域名：** 2kbuildscout.com
**版本：** MVP V1.0
**API Version：** `/api/v1`
**数据库：** Cloudflare D1 / SQLite
**前端：** Astro / React
**后端：** Cloudflare Workers
**核心原则：** Version Isolated / Evidence First / No Fabricated Recommendation

---

# 1. API 目标

MVP API只解决四件事情：

```text
1. 告诉前端当前有哪些游戏版本
2. 给Planner提供问题配置
3. 根据用户选择返回Build Direction
4. 让系统记录用户行为
```

整体链路：

```text
Browser
   │
   ↓
Astro / React
   │
   ↓
/api/v1
   │
   ├── Versions
   ├── Planner
   ├── Research Cards
   └── Analytics
         │
         ↓
       D1
```

---

# 2. MVP API清单

| Method | Endpoint                              | 用途              | 优先级 |
| ------ | ------------------------------------- | --------------- | --- |
| GET    | `/api/v1/versions`                    | 获取游戏版本          | P0  |
| GET    | `/api/v1/versions/:version`           | 获取版本信息          | P0  |
| GET    | `/api/v1/:version/planner/config`     | 获取Planner配置     | P0  |
| POST   | `/api/v1/:version/planner/recommend`  | 获取推荐方向          | P0  |
| GET    | `/api/v1/:version/cards/:id`          | 获取Research Card | P0  |
| GET    | `/api/v1/:version/cards/:id/evidence` | 获取Evidence      | P0  |
| POST   | `/api/v1/analytics/events`            | 记录行为            | P0  |
| GET    | `/api/v1/health`                      | 健康检查            | P0  |

MVP暂时不做：

```text
POST /users
POST /login
POST /builds
POST /ai/chat
POST /comments
POST /ratings
```

---

# 3. API基础规范

## 3.1 Base URL

生产：

```text
https://2kbuildscout.com/api/v1
```

开发：

```text
/api/v1
```

推荐前端统一使用相对路径：

```javascript
fetch("/api/v1/2k27/planner/config")
```

这样以后更换API部署地址时不需要修改前端。

---

# 4. Response统一格式

成功：

```json
{
  "success": true,
  "data": {}
}
```

失败：

```json
{
  "success": false,
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Invalid planner input."
  }
}
```

不要让不同接口返回完全不同的数据结构。

---

# 5. HTTP状态码

统一：

| Code | 用途     |
| ---- | ------ |
| 200  | 成功     |
| 201  | 创建成功   |
| 400  | 参数错误   |
| 404  | 数据不存在  |
| 409  | 数据状态冲突 |
| 429  | 请求过多   |
| 500  | 服务端错误  |

---

# 6. API 1：获取游戏版本

## GET

```text
/api/v1/versions
```

### 用途

用于：

* Header版本切换
* Footer版本导航
* SEO版本页面
* 未来2K28上线

---

## Response

```json
{
  "success": true,
  "data": {
    "versions": [
      {
        "version": "2K27",
        "display_name": "NBA 2K27",
        "status": "early_access",
        "is_current": true
      },
      {
        "version": "2K26",
        "display_name": "NBA 2K26",
        "status": "archived",
        "is_current": false
      },
      {
        "version": "2K28",
        "display_name": "NBA 2K28",
        "status": "planned",
        "is_current": false
      }
    ]
  }
}
```

---

# 7. API 2：获取指定版本

## GET

```text
/api/v1/versions/2k27
```

Response：

```json
{
  "success": true,
  "data": {
    "version": "2K27",
    "display_name": "NBA 2K27",
    "status": "early_access",
    "is_current": true
  }
}
```

---

# 8. API 3：获取Planner配置

## GET

```text
/api/v1/2k27/planner/config
```

这是Planner页面初始化时最重要的接口之一。

前端不要把：

```text
PG
SG
SF
PF
C
Rec
Park
Shooting
...
```

全部硬编码。

应该由API返回。

---

# 9. Response

```json
{
  "success": true,
  "data": {
    "game_version": "2K27",

    "questions": [
      {
        "id": "position",
        "title": "What position do you expect to play?",
        "required": true,
        "options": [
          {
            "value": "PG",
            "label": "Point Guard"
          },
          {
            "value": "SG",
            "label": "Shooting Guard"
          },
          {
            "value": "SF",
            "label": "Small Forward"
          },
          {
            "value": "PF",
            "label": "Power Forward"
          },
          {
            "value": "C",
            "label": "Center"
          },
          {
            "value": "not_sure",
            "label": "Not sure"
          }
        ]
      },
      {
        "id": "mode",
        "title": "Where will you play most?",
        "required": true,
        "options": [
          {
            "value": "Rec",
            "label": "Rec"
          },
          {
            "value": "Park",
            "label": "Park"
          },
          {
            "value": "MyCareer",
            "label": "MyCareer"
          },
          {
            "value": "not_sure",
            "label": "Not sure"
          }
        ]
      },
      {
        "id": "priority",
        "title": "What matters most?",
        "required": true,
        "multi_select": true,
        "min_select": 1,
        "max_select": 3,
        "options": [
          {
            "value": "shooting",
            "label": "Shooting"
          },
          {
            "value": "playmaking",
            "label": "Playmaking"
          },
          {
            "value": "ball_handling",
            "label": "Ball Handling"
          },
          {
            "value": "defense",
            "label": "Defense"
          },
          {
            "value": "rebounding",
            "label": "Rebounding"
          },
          {
            "value": "finishing",
            "label": "Finishing"
          }
        ]
      }
    ]
  }
}
```

---

# 10. Planner Input

用户提交：

```json
{
  "position": "PG",
  "mode": "Rec",
  "priorities": [
    "shooting",
    "playmaking"
  ]
}
```

---

# 11. API 4：Planner Recommendation

## POST

```text
/api/v1/2k27/planner/recommend
```

这是整个MVP最核心的API。

---

# 12. Request

```json
{
  "position": "PG",
  "mode": "Rec",
  "priorities": [
    "shooting",
    "playmaking"
  ]
}
```

---

# 13. Request规则

### position

允许：

```text
PG
SG
SF
PF
C
not_sure
```

### mode

允许：

```text
Rec
Park
MyCareer
not_sure
```

### priorities

最少：

```text
1
```

最多：

```text
3
```

---

# 14. 正常推荐 Response

例如：

```json
{
  "success": true,
  "data": {
    "result_type": "recommendation",

    "card": {
      "id": 1,
      "code": "BD-027-001",
      "direction": "Scoring Playmaker",

      "who_is_it_for": "Rec玩家，想自己组织进攻并保留稳定外线得分能力，不愿把点数全押防守",

      "strengths": [
        "持球突破分球",
        "外线牵制防守",
        "自主创造进攻"
      ],

      "trade_offs": [
        "防守端投入有限",
        "身材偏小则终结能力弱"
      ],

      "verification_status": "pending",
      "confidence": "medium",

      "is_recommendable": true
    }
  }
}
```

---

# 15. 为什么Response返回完整Card？

因为前端结果页需要：

```text
Direction
Who is it for
Strengths
Trade-offs
Confidence
Verification
```

如果前端还要：

```text
GET /cards/:id
```

才能显示完整结果，会增加一次请求。

MVP直接返回完整Card。

---

# 16. 推荐结果必须返回Evidence数量

建议加入：

```json
{
  "evidence_count": 2
}
```

例如：

```json
{
  "id": 1,
  "code": "BD-027-001",
  "direction": "Scoring Playmaker",
  "confidence": "medium",
  "verification_status": "pending",
  "evidence_count": 2
}
```

这样结果页可以显示：

> Based on 2 supporting sources

---

# 17. Not Sure处理

## Position = not_sure

API不要生成一个假的：

```text
Balanced Build
```

而返回：

```json
{
  "success": true,
  "data": {
    "result_type": "reselect",

    "message": "Pick the position you expect to play most often. We'll give you a more relevant direction.",

    "target_step": "position"
  }
}
```

前端：

```text
← 回到Position
```

---

# 18. Mode = not_sure

如果Position已经确定：

```text
PG
Mode = Not sure
```

使用：

```text
Rec
```

作为默认模式。

Response：

```json
{
  "success": true,
  "data": {
    "result_type": "recommendation",
    "fallback_used": true,
    "fallback_reason": "mode_not_sure_defaulted_to_rec",

    "card": {}
  }
}
```

这样数据分析时能够知道：

> 这个推荐不是用户明确选择Rec，而是系统兜底到Rec。

这个字段非常有价值。

---

# 19. 没有匹配规则

例如：

```text
PF
Park
Shooting
```

目前没有对应Rule。

不要强行推荐。

返回：

```json
{
  "success": true,
  "data": {
    "result_type": "no_match",

    "message": "We don't have a confident direction for this combination yet.",

    "suggestion": "Here are the closest directions we can currently support.",

    "alternatives": []
  }
}
```

---

# 20. 为什么这很重要？

因为：

```text
没有Rule
```

不等于：

```text
AI猜一个
```

我们的产品核心原则：

> **不知道，就明确告诉用户不知道。**

这也是2KBuildScout和普通“AI Build Generator”最大的产品哲学区别之一。

---

# 21. Conflicted处理

如果：

```text
verification_status = conflicted
```

即使Rule匹配，也：

```text
不能作为正常Recommendation
```

API返回：

```json
{
  "success": true,
  "data": {
    "result_type": "evidence_warning",

    "message": "Evidence is currently inconsistent.",

    "card": {
      "code": "BD-027-XXX",
      "direction": "Example Direction",
      "confidence": "low",
      "verification_status": "conflicted"
    },

    "next_action": "see_evidence"
  }
}
```

前端不能显示：

> Recommended for you

而应该：

> Evidence is currently inconsistent.

---

# 22. API 5：Research Card

## GET

```text
/api/v1/2k27/cards/BD-027-001
```

---

# 23. Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "code": "BD-027-001",
    "game_version": "2K27",

    "position": "PG",
    "mode": "Rec",

    "direction": "Scoring Playmaker",

    "who_is_it_for": "Rec玩家，想自己组织进攻并保留稳定外线得分能力",

    "priorities": [
      "shooting",
      "playmaking"
    ],

    "strengths": [
      "持球突破分球",
      "外线牵制防守",
      "自主创造进攻"
    ],

    "trade_offs": [
      "防守端投入有限",
      "身材偏小则终结能力弱"
    ],

    "verification_status": "pending",
    "confidence": "medium",

    "is_recommendable": true,

    "evidence_count": 2,

    "last_verified_at": "2026-08-27"
  }
}
```

---

# 24. API 6：Evidence

## GET

```text
/api/v1/2k27/cards/BD-027-001/evidence
```

---

# 25. Response

```json
{
  "success": true,
  "data": {
    "card_code": "BD-027-001",

    "evidence": [
      {
        "type": "creator",
        "source_name": "Ludo Guide",
        "title": null,
        "url": "https://www.ludo.guide/guide/nba-2k27/player-builds-customization/point-guard-builds",

        "summary": "PG方向强调Playmaking与Shooting能力组合。",

        "strength": "medium",

        "captured_at": "2026-08-27"
      },
      {
        "type": "creator",
        "source_name": "Hone",
        "url": "https://hone.gg/blog/nba-2k27-best-builds/",

        "summary": "PG方向建议平衡控球、速度、投篮和防守投入。",

        "strength": "medium",

        "captured_at": "2026-08-27"
      }
    ]
  }
}
```

---

# 26. Evidence URL安全要求

后台允许录入URL。

API返回前必须进行：

```text
URL validation
HTTPS validation
domain validation
```

MVP至少禁止：

```text
javascript:
data:
file:
```

不要允许管理员误把恶意URL塞进前端。

---

# 27. API 7：Analytics

## POST

```text
/api/v1/analytics/events
```

---

# 28. Request

```json
{
  "session_id": "anonymous-session-id",

  "event_name": "planner_start",

  "game_version": "2K27",

  "page_path": "/nba-2k27/planner",

  "properties": {}
}
```

---

# 29. planner_question_answered

```json
{
  "session_id": "abc123",

  "event_name": "planner_question_answered",

  "game_version": "2K27",

  "page_path": "/nba-2k27/planner",

  "properties": {
    "question": "position",
    "value": "PG"
  }
}
```

---

# 30. planner_completed

```json
{
  "session_id": "abc123",

  "event_name": "planner_completed",

  "game_version": "2K27",

  "page_path": "/nba-2k27/planner",

  "card_id": 1,

  "properties": {
    "position": "PG",
    "mode": "Rec",
    "priorities": [
      "shooting",
      "playmaking"
    ],
    "fallback_used": false
  }
}
```

---

# 31. next_step_clicked

```json
{
  "session_id": "abc123",

  "event_name": "next_step_clicked",

  "game_version": "2K27",

  "card_id": 1,

  "page_path": "/nba-2k27/planner/result",

  "properties": {
    "destination": "/nba-2k27/guides"
  }
}
```

---

# 32. Analytics接口的特殊要求

Analytics失败：

**不能影响Planner正常使用。**

例如：

```text
POST /analytics/events
```

返回500。

前端仍然应该：

```text
Planner正常运行
↓
用户正常看到Recommendation
```

而不是：

```text
Analytics失败
↓
整个页面报错
```

Analytics必须是：

> Best effort

---

# 33. API 8：Health

## GET

```text
/api/v1/health
```

Response：

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "service": "2kbuildscout-api",
    "version": "1.0.0"
  }
}
```

用于：

* Cloudflare监控
* 部署检查
* CI/CD smoke test

---

# 34. Planner核心算法

MVP不需要复杂算法。

后端执行：

```text
1. 验证游戏版本
2. 验证Position
3. 验证Mode
4. 验证Priority
5. 检查Not Sure
6. 查询Planner Rules
7. 找到匹配Rule
8. 获取Research Card
9. 检查Verification Status
10. 检查is_recommendable
11. 返回结果
```

伪代码：

```text
function recommend(input):

    validate(input)

    if position == "not_sure":
        return RESELECT_POSITION

    if mode == "not_sure":
        mode = "Rec"
        fallback_used = true

    rules = findMatchingRules(
        version,
        position,
        mode,
        priorities
    )

    if no rules:
        return NO_MATCH

    rule = highestPriority(rules)

    card = getCard(rule.direction_card_id)

    if card.verification_status == "conflicted":
        return EVIDENCE_WARNING

    if card.is_recommendable == false:
        return NO_MATCH

    return RECOMMENDATION
```

---

# 35. Rule Matching

例如数据库：

```text
PG
Rec
[Shooting, Playmaking]
```

用户：

```text
PG
Rec
[Shooting, Playmaking, Defense]
```

仍然可以命中：

```text
contains_all
```

因为：

```text
用户Priority
包含
Rule要求Priority
```

即：

```text
User = A + B + C

Rule = A + B

A+B ⊆ A+B+C
```

---

# 36. 多规则冲突

如果未来出现：

```text
Rule A
PG + Rec + Shooting
Priority = 10

Rule B
PG + Rec + Shooting
Priority = 20
```

取：

```text
rule_priority最低数字
```

即：

```text
10
```

同时后台应该把这种情况视为：

```text
Rule Conflict
```

后续管理员处理。

---

# 37. 不允许前端自己做推荐

这是开发时必须明确的一条：

**错误方式：**

```javascript
if(position === "PG") {
   return "Scoring Playmaker";
}
```

正确方式：

```javascript
fetch(
  "/api/v1/2k27/planner/recommend",
  {
    method: "POST",
    body: JSON.stringify(input)
  }
)
```

所有推荐逻辑：

> **必须由后端数据驱动。**

---

# 38. SEO页面与API关系

未来：

```text
/nba-2k27/builder
/nba-2k27/planner
/nba-2k27/builds
/nba-2k27/guides
```

页面负责：

```text
SEO
UI
Content
```

API负责：

```text
Data
Recommendation
Evidence
Analytics
```

不要把SEO内容全部塞进API。

---

# 39. 2K26 / 2K27 / 2K28 API隔离

推荐：

```text
/api/v1/2k26/...
/api/v1/2k27/...
/api/v1/2k28/...
```

例如：

```text
GET /api/v1/2k27/planner/config
```

和：

```text
GET /api/v1/2k28/planner/config
```

是两个完全不同的数据上下文。

---

# 40. 2K28上线流程

未来2K28上线：

```text
创建 game_version
        ↓
录入 Research Card
        ↓
录入 Evidence
        ↓
审核 Verification
        ↓
创建 Planner Rules
        ↓
打开 /nba-2k28/planner
```

**不需要改前端代码。**

这是技术架构能否真正支持年度迭代的关键验收点。

---

# 41. API错误码

建议固定：

```text
INVALID_REQUEST
INVALID_VERSION
INVALID_POSITION
INVALID_MODE
INVALID_PRIORITY
VERSION_NOT_FOUND
CARD_NOT_FOUND
RULE_NOT_FOUND
NO_MATCHING_RULE
RECOMMENDATION_BLOCKED
EVIDENCE_CONFLICT
RATE_LIMITED
INTERNAL_ERROR
```

例如：

```json
{
  "success": false,
  "error": {
    "code": "NO_MATCHING_RULE",
    "message": "No confident direction is available for this combination."
  }
}
```

---

# 42. Rate Limit

MVP虽然没有登录，也必须限制API滥用。

建议：

```text
Planner:
60 requests / IP / minute

Analytics:
120 requests / IP / minute

GET:
120 requests / IP / minute
```

具体值上线后根据Cloudflare Analytics调整。

---

# 43. Caching

以下接口可以缓存：

```text
GET /versions
GET /versions/:version
GET /:version/planner/config
GET /:version/cards/:id
GET /:version/cards/:id/evidence
```

推荐：

```text
Cache-Control:
public, max-age=300
```

Research Card更新频率不高，可以进一步使用：

```text
s-maxage
```

---

# 44. 不缓存Recommendation POST

不要：

```text
POST /planner/recommend
```

做长时间公共缓存。

因为：

```text
用户输入
```

不同。

后端查询D1即可。

MVP数据量非常小，不需要复杂缓存系统。

---

# 45. 安全要求

MVP：

### 不需要

```text
OAuth
JWT
User Account
Password
```

### 需要

```text
CORS限制
Rate Limit
Input Validation
URL Validation
SQL Parameter Binding
Error Sanitization
```

尤其禁止：

```javascript
SQL = `SELECT * FROM cards WHERE position = '${position}'`
```

必须使用参数化查询。

---

# 46. API版本控制

不要：

```text
/api/planner
```

直接裸奔。

统一：

```text
/api/v1/...
```

未来如果数据库或Response结构发生重大变化：

```text
/api/v2/...
```

这样不会破坏旧前端。

---

# 47. API与数据库字段映射

```text
game_versions
      ↓
GET /versions

research_cards
      ↓
GET /cards/:id

research_evidence
      ↓
GET /cards/:id/evidence

planner_rules
      ↓
POST /planner/recommend

analytics_events
      ↓
POST /analytics/events
```

非常简单。

这正适合MVP。

---

# 48. MVP API Definition of Done

## P0

### Version

* [ ] `/versions`
* [ ] `/versions/:version`
* [ ] 2K26/27/28隔离
* [ ] Current Version正确

### Planner

* [ ] `/planner/config`
* [ ] `/planner/recommend`
* [ ] Position校验
* [ ] Mode校验
* [ ] Priority校验
* [ ] Not sure处理
* [ ] No Match处理
* [ ] Conflicted处理

### Research

* [ ] Card API
* [ ] Evidence API
* [ ] Confidence
* [ ] Verification Status
* [ ] Evidence Count

### Analytics

* [ ] planner_start
* [ ] question_answered
* [ ] planner_completed
* [ ] recommendation_viewed
* [ ] evidence_opened
* [ ] next_step_clicked

### Infrastructure

* [ ] Health Check
* [ ] Rate Limit
* [ ] Input Validation
* [ ] Error Handling
* [ ] API Versioning

---

# 49. MVP暂时不要做的API

非常重要。

第一版**不要因为“以后可能需要”就提前开发**：

```text
/users
/auth
/login
/register
/profile
/favorites
/comments
/likes
/community
/ai/chat
/build-generator
/build-save
/build-share
/notifications
/subscription
/payment
```

这些都会把项目从：

> **7天验证Build Decision需求**

变成：

> **开发一个完整NBA 2K社区平台**

这是我们目前最需要避免的范围膨胀。

---

# 50. 最终MVP API架构

最终控制在：

```text
                    2KBuildScout
                         │
                  /api/v1
                         │
       ┌─────────────────┼─────────────────┐
       │                 │                 │
    Versions          Planner          Research
       │                 │                 │
       │                 │                 ├── Cards
       │                 │                 └── Evidence
       │                 │
       │                 └── Recommendation
       │
       └── 2K26 / 2K27 / 2K28

                         │
                         ↓
                    Analytics
                         │
                         ↓
                        D1
```

---

# 51. 最重要的接口只有一个

如果开发时间非常紧，整个MVP最核心的是：

```text
POST

/api/v1/2k27/planner/recommend
```

因为2KBuildScout最终要验证的不是：

> 用户喜不喜欢看Build文章？

而是：

> **用户是否愿意告诉我们自己的位置、玩法和优先级，并接受一个“有证据、有取舍解释”的Build Direction推荐？**

所以第一阶段技术资源应该优先保证：

```text
Planner UI
     ↓
API
     ↓
Rule Engine
     ↓
Research Card
     ↓
Evidence
     ↓
Analytics
```

这一条链**完整跑通**。

---

## 下一步

现在我们已经基本形成完整的技术落地链：

```text
PRD
 ↓
MVP产品设计
 ↓
执行规格书
 ↓
数据规格书
 ↓
Research Card Database
 ↓
数据库 Schema + Seed
 ↓
API 接口规格书
 ↓