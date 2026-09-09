
# 《2KBuildScout MVP 数据库 Schema + Seed 数据 V1.0》

**项目：** 2KBuildScout
**域名：** `2kbuildscout.com`
**数据库：** Cloudflare D1
**版本：** V1.0
**适用阶段：** MVP / Phase 0
**当前游戏版本：** NBA 2K27
**核心原则：** Evidence First / Version Isolated / No Fabricated Data

---

# 一、数据库总体结构

核心数据关系：

```text
game_versions
      │
      ├──────────────┐
      ↓              ↓
research_cards    planner_rules
      │
      ↓
research_evidence
      │
      ↓
source_domains

analytics_events
```

实际可以理解成：

```text
NBA 2K27
   │
   ├── Research Card
   │      ├── Evidence 1
   │      ├── Evidence 2
   │      └── Evidence 3...
   │
   └── Planner Rule
          ↓
      用户选择
      Position
      Mode
      Priority
          ↓
      输出 Research Card
```

---

# 二、核心设计原则

## 2.1 游戏版本必须是一级隔离

不能：

```text
BD-001
NBA 2K27
```

然后下一年直接修改成：

```text
BD-001
NBA 2K28
```

这样会导致历史数据污染。

正确方式：

```text
NBA 2K26
 └── BD-026-001

NBA 2K27
 └── BD-027-001

NBA 2K28
 └── BD-028-001
```

即使两个版本方向完全一样，也必须是**不同的数据记录**。

---

# 三、表结构

## 3.1 game_versions

游戏版本主表。

```sql
CREATE TABLE game_versions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    game_code TEXT NOT NULL,
    version_code TEXT NOT NULL,
    display_name TEXT NOT NULL,

    release_date TEXT,
    early_access_date TEXT,

    status TEXT NOT NULL DEFAULT 'planned',

    is_current INTEGER NOT NULL DEFAULT 0,

    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UNIQUE(game_code, version_code)
);
```

### 字段说明

| 字段                  | 说明                                       |
| ------------------- | ---------------------------------------- |
| `game_code`         | 固定 `NBA2K`                               |
| `version_code`      | `2K26` / `2K27` / `2K28`                 |
| `display_name`      | NBA 2K27                                 |
| `release_date`      | 正式发售日期                                   |
| `early_access_date` | Early Access日期                           |
| `status`            | planned / early_access / live / archived |
| `is_current`        | 当前网站默认版本                                 |

---

# 四、Seed：游戏版本

```sql
INSERT INTO game_versions
(game_code, version_code, display_name, release_date, early_access_date, status, is_current)
VALUES

('NBA2K', '2K26', 'NBA 2K26', '2025-09-05', NULL, 'archived', 0),

('NBA2K', '2K27', 'NBA 2K27', NULL, '2026-08-26', 'early_access', 1),

('NBA2K', '2K28', 'NBA 2K28', NULL, NULL, 'planned', 0);
```

这里特别注意：

**2K28现在只是占位版本。**

不能提前写：

```text
2K28最佳Build
2K28属性
2K28阈值
```

没有证据就没有数据。

---

# 五、research_cards

这是整个产品最核心的数据表。

一个 Research Card 就是一个：

> “针对某种玩家需求，我们认为值得考虑的 Build Direction。”

---

## 5.1 Schema

```sql
CREATE TABLE research_cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    card_code TEXT NOT NULL,

    game_version_id INTEGER NOT NULL,

    position TEXT NOT NULL,
    mode TEXT NOT NULL,

    direction TEXT NOT NULL,

    who_is_it_for TEXT NOT NULL,

    strengths_json TEXT NOT NULL,
    trade_offs_json TEXT NOT NULL,

    verification_status TEXT NOT NULL DEFAULT 'pending',
    confidence TEXT NOT NULL DEFAULT 'low',

    is_recommendable INTEGER NOT NULL DEFAULT 0,
    display_priority INTEGER NOT NULL DEFAULT 99,

    notes TEXT,

    last_verified_at TEXT,

    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (game_version_id)
        REFERENCES game_versions(id),

    UNIQUE(game_version_id, card_code)
);
```

---

# 六、Verification Status

必须固定枚举。

```text
pending
verified
unverified
conflicted
```

对应中文：

| Status       | 含义                |
| ------------ | ----------------- |
| `verified`   | 已有足够可靠证据确认        |
| `pending`    | 有方向性证据，但还没有完成充分验证 |
| `unverified` | 缺乏可靠证据            |
| `conflicted` | 不同证据存在明显冲突        |

---

# 七、Confidence

固定三档：

```text
high
medium
low
```

不要出现：

```text
medium-high
low-medium
strong
very high
quite confident
```

前端统一映射：

```text
high   → High
medium → Medium
low    → Low
```

如果感觉介于两个等级：

**选择较低等级。**

例如：

```text
Medium-High
```

统一存：

```text
medium
```

而不是增加第四、第五档。

---

# 八、Priority

Research Card 不直接保存多个 Priority 字段。

单独建立：

```text
research_card_priorities
```

因为未来可能从：

```text
Shooting + Playmaking
```

扩展到：

```text
Shooting
Playmaking
Ball Handling
Defense
Rebounding
Finishing
```

---

# 九、priority_types

```sql
CREATE TABLE priority_types (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    code TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL,

    sort_order INTEGER NOT NULL DEFAULT 0
);
```

### Seed

```sql
INSERT INTO priority_types
(code, display_name, sort_order)
VALUES
('shooting', 'Shooting', 1),
('playmaking', 'Playmaking', 2),
('ball_handling', 'Ball Handling', 3),
('defense', 'Defense', 4),
('rebounding', 'Rebounding', 5),
('finishing', 'Finishing', 6);
```

---

# 十、research_card_priorities

```sql
CREATE TABLE research_card_priorities (
    card_id INTEGER NOT NULL,
    priority_id INTEGER NOT NULL,

    priority_rank INTEGER NOT NULL DEFAULT 1,

    PRIMARY KEY (card_id, priority_id),

    FOREIGN KEY (card_id)
        REFERENCES research_cards(id),

    FOREIGN KEY (priority_id)
        REFERENCES priority_types(id)
);
```

例如：

```text
BD-027-001
    ↓
Shooting
Playmaking
```

---

# 十一、research_evidence

Evidence 必须和 Research Card 分离。

这是整个数据库非常重要的一点。

不要把：

```text
Evidence URL
Evidence Source
```

直接塞到 Research Card 里。

因为一个 Card 未来可能有：

```text
2个Creator
3个Community
1个Official
1个Testing
```

---

## 11.1 Schema

```sql
CREATE TABLE research_evidence (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    card_id INTEGER NOT NULL,

    evidence_type TEXT NOT NULL,

    title TEXT,

    source_name TEXT,

    source_url TEXT NOT NULL,

    evidence_summary TEXT,

    evidence_strength TEXT DEFAULT 'medium',

    is_independent INTEGER NOT NULL DEFAULT 1,

    captured_at TEXT,

    notes TEXT,

    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (card_id)
        REFERENCES research_cards(id)
);
```

---

# 十二、Evidence Type

固定：

```text
official
community
creator
testing
editorial
```

含义：

| 类型        | 含义                              |
| --------- | ------------------------------- |
| Official  | 官方信息                            |
| Community | Reddit、论坛、社区讨论                  |
| Creator   | YouTube / Creator / Build Guide |
| Testing   | 自己实机测试                          |
| Editorial | 编辑团队整理分析                        |

---

# 十三、Evidence Strength

固定：

```text
high
medium
low
```

注意：

**Evidence Strength ≠ Research Card Confidence**

例如：

```text
Evidence 1
NBA2KLab
Strength = high

Evidence 2
Creator
Strength = medium

Research Card
Confidence = medium
```

完全合理。

---

# 十四、source_domains

用于以后做来源统计。

```sql
CREATE TABLE source_domains (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    domain TEXT NOT NULL UNIQUE,

    source_type TEXT,

    trust_level TEXT DEFAULT 'medium',

    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

例如：

```text
nba2klab.com
hone.gg
ludo.guide
nba2k27zenscript.com
```

---

# 十五、Planner Rules

Planner 不应该直接把：

```text
PG + Rec + Shooting + Playmaking
```

写死在前端代码里面。

必须进入数据库。

---

## 15.1 planner_rules

```sql
CREATE TABLE planner_rules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    game_version_id INTEGER NOT NULL,

    position TEXT NOT NULL,
    mode TEXT NOT NULL,

    direction_card_id INTEGER,

    priority_match_type TEXT NOT NULL DEFAULT 'contains_all',

    priority_values_json TEXT NOT NULL,

    rule_status TEXT NOT NULL DEFAULT 'active',

    rule_priority INTEGER NOT NULL DEFAULT 100,

    notes TEXT,

    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (game_version_id)
        REFERENCES game_versions(id),

    FOREIGN KEY (direction_card_id)
        REFERENCES research_cards(id)
);
```

---

# 十六、为什么 Rule 不直接写 Direction？

不要：

```text
direction = "Scoring Playmaker"
```

而应该：

```text
direction_card_id = 1
```

因为：

```text
Rule
   ↓
Research Card
   ↓
Evidence
```

这样以后修改：

```text
Scoring Playmaker
```

的文案，只需要修改 Card。

不用修改 Rule。

---

# 十七、Planner Rule Seed

当前正式推荐只保留4条。

### Rule 1

```sql
INSERT INTO planner_rules
(
    game_version_id,
    position,
    mode,
    direction_card_id,
    priority_match_type,
    priority_values_json,
    rule_status,
    rule_priority
)
VALUES
(
    2,
    'PG',
    'Rec',
    1,
    'contains_all',
    '["shooting","playmaking"]',
    'active',
    10
);
```

---

### Rule 2

```sql
INSERT INTO planner_rules
(
    game_version_id,
    position,
    mode,
    direction_card_id,
    priority_match_type,
    priority_values_json,
    rule_status,
    rule_priority
)
VALUES
(
    2,
    'SG',
    'Park',
    2,
    'contains_all',
    '["shooting","ball_handling"]',
    'active',
    20
);
```

---

### Rule 3

```sql
INSERT INTO planner_rules
(
    game_version_id,
    position,
    mode,
    direction_card_id,
    priority_match_type,
    priority_values_json,
    rule_status,
    rule_priority
)
VALUES
(
    2,
    'SF',
    'Rec',
    3,
    'contains_all',
    '["defense","shooting"]',
    'active',
    10
);
```

---

### Rule 4

```sql
INSERT INTO planner_rules
(
    game_version_id,
    position,
    mode,
    direction_card_id,
    priority_match_type,
    priority_values_json,
    rule_status,
    rule_priority
)
VALUES
(
    2,
    'C',
    'Rec',
    5,
    'contains_all',
    '["rebounding","defense"]',
    'active',
    10
);
```

---

# 十八、这里有一个重要调整

之前的数据编号：

```text
BD-001
BD-003
BD-004
BD-006
```

我建议数据库正式落地时**不要继续沿用这个编号方式**。

改成：

```text
BD-027-001
BD-027-002
BD-027-003
BD-027-004
```

甚至：

```text
BD-27-PG-001
BD-27-SG-001
BD-27-SF-001
BD-27-C-001
```

我更推荐第一种：

```text
BD-027-001
```

原因非常简单：

明年：

```text
BD-028-001
```

一眼就知道属于2K28。

---

# 十九、MVP Research Card Seed

## BD-027-001

```sql
INSERT INTO research_cards
(
    card_code,
    game_version_id,
    position,
    mode,
    direction,
    who_is_it_for,
    strengths_json,
    trade_offs_json,
    verification_status,
    confidence,
    is_recommendable,
    display_priority,
    notes,
    last_verified_at
)
VALUES
(
    'BD-027-001',
    2,
    'PG',
    'Rec',
    'Scoring Playmaker',
    'Rec玩家，想自己组织进攻并保留稳定外线得分能力，不愿把点数全押防守',
    '["持球突破分球","外线牵制防守","自主创造进攻"]',
    '["防守端投入有限","身材偏小则终结能力弱"]',
    'pending',
    'medium',
    1,
    1,
    '两个独立来源方向一致，但具体属性阈值未经官方或实机确认',
    '2026-08-27'
);
```

---

# 二十、BD-027-002

```sql
INSERT INTO research_cards
(
    card_code,
    game_version_id,
    position,
    mode,
    direction,
    who_is_it_for,
    strengths_json,
    trade_offs_json,
    verification_status,
    confidence,
    is_recommendable,
    display_priority,
    notes,
    last_verified_at
)
VALUES
(
    'BD-027-002',
    2,
    'SG',
    'Park',
    'Shot-Creating Guard',
    '打Park单挑或小场地对抗较多，需要自己过人和出手的得分后卫',
    '["自主创造投篮空间","变向突破","外线拉开空间"]',
    '["防守端投入有限","身材偏小终结能力受限"]',
    'pending',
    'low',
    1,
    3,
    '当前来源更偏5v5协同型副控，Park场景属于推断延伸，Phase 1需要补充Park专属证据',
    '2026-08-27'
);
```

---

# 二十一、BD-027-003

```sql
INSERT INTO research_cards
(
    card_code,
    game_version_id,
    position,
    mode,
    direction,
    who_is_it_for,
    strengths_json,
    trade_offs_json,
    verification_status,
    confidence,
    is_recommendable,
    display_priority,
    notes,
    last_verified_at
)
VALUES
(
    'BD-027-003',
    2,
    'SF',
    'Rec',
    'Two-Way Wing',
    '想要攻防两端都有贡献、能够换防多个位置的锋线玩家',
    '["攻防两端均衡","换防覆盖面广","Rec团队适配度高"]',
    '["每项能力都非顶尖","属性分配不能极端化"]',
    'pending',
    'medium',
    1,
    0,
    '本批次证据交叉验证程度较高，两个独立来源方向高度一致，但仍需正式发售后继续验证',
    '2026-08-27'
);
```

---

# 二十二、BD-027-004

```sql
INSERT INTO research_cards
(
    card_code,
    game_version_id,
    position,
    mode,
    direction,
    who_is_it_for,
    strengths_json,
    trade_offs_json,
    verification_status,
    confidence,
    is_recommendable,
    display_priority,
    notes,
    last_verified_at
)
VALUES
(
    'BD-027-004',
    2,
    'PF',
    'Rec',
    'Defensive Big',
    '想在内线做篮板、协防和护框等团队工作，不追求个人进攻数据的大前锋',
    '["护框","二次进攻篮板","协防覆盖"]',
    '["进攻端投入极少","外线威胁有限"]',
    'pending',
    'low',
    0,
    4,
    '两个来源方向大致一致但权重不均，不进入Planner默认推荐，仅作为相邻方向参考',
    '2026-08-27'
);
```

注意：

这里：

```text
is_recommendable = 0
```

所以虽然 Card 存在：

```text
Planner 不应该主动推荐它。
```

---

# 二十三、BD-027-005

```sql
INSERT INTO research_cards
(
    card_code,
    game_version_id,
    position,
    mode,
    direction,
    who_is_it_for,
    strengths_json,
    trade_offs_json,
    verification_status,
    confidence,
    is_recommendable,
    display_priority,
    notes,
    last_verified_at
)
VALUES
(
    'BD-027-005',
    2,
    'C',
    'Rec',
    'Defensive Anchor',
    '想在Rec里做护框和篮板核心，不需要自己大量持球进攻的中锋玩家',
    '["二次进攻篮板","护框盖帽","内线终结"]',
    '["外线威胁有限","换防到外线时速度吃亏"]',
    'pending',
    'medium',
    1,
    0,
    '两个独立来源方向高度一致，其中一个来自Builder数据库型站点；正式发售后继续核实',
    '2026-08-27'
);
```

---

# 二十四、为什么数据库里保留 BD-027-004，但不推荐？

这是故意设计的。

数据库有三种不同状态：

```text
存在
↓
可以展示
↓
可以推荐
```

不是一回事。

例如：

### BD-027-004

```text
存在：YES
展示：YES
推荐：NO
```

这样用户可以看到：

> Defensive Big

但不能因为用户选择：

```text
PF + Rec + Defense + Rebounding
```

就直接告诉他：

> This is your recommended build direction.

这符合我们一直坚持的：

**证据不足 ≠ 可以强推荐。**

---

# 二十五、Evidence Seed

## BD-027-001 Evidence

```sql
INSERT INTO research_evidence
(
    card_id,
    evidence_type,
    source_name,
    source_url,
    evidence_summary,
    evidence_strength,
    is_independent,
    captured_at
)
VALUES
(
    1,
    'creator',
    'Ludo Guide',
    'https://www.ludo.guide/guide/nba-2k27/player-builds-customization/point-guard-builds',
    'PG方向强调Playmaking与Shooting能力的组合。',
    'medium',
    1,
    '2026-08-27'
);
```

```sql
INSERT INTO research_evidence
(
    card_id,
    evidence_type,
    source_name,
    source_url,
    evidence_summary,
    evidence_strength,
    is_independent,
    captured_at
)
VALUES
(
    1,
    'creator',
    'Hone',
    'https://hone.gg/blog/nba-2k27-best-builds/',
    'PG方向建议平衡Handle、Speed with Ball、Shooting和Perimeter Defense。',
    'medium',
    1,
    '2026-08-27'
);
```

---

# 二十六、BD-027-002 Evidence

只保存真实已经找到的证据。

```sql
INSERT INTO research_evidence
(
    card_id,
    evidence_type,
    source_name,
    source_url,
    evidence_summary,
    evidence_strength,
    is_independent,
    captured_at
)
VALUES
(
    2,
    'creator',
    'Hone',
    'https://hone.gg/blog/nba-2k27-best-builds/',
    '资料中涉及PG的速度、控球、外线防守等属性分配方向。',
    'low',
    1,
    '2026-08-27'
);
```

但这里实际上**不建议继续使用 BD-027-002 作为正式 Card**。

因为之前的调研结论已经明确：

> 2K27专属证据对于Lockdown方向更偏向SG/SF，而不是PG。

所以正式数据库最好将：

```text
BD-027-002
```

放入：

```text
removed / rejected
```

而不是正常 Research Card。

---

# 二十七、rejected_cards

专门记录被砍掉的数据。

```sql
CREATE TABLE rejected_cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    original_card_code TEXT NOT NULL,

    game_version_id INTEGER NOT NULL,

    position TEXT,
    mode TEXT,
    direction TEXT,

    rejection_reason TEXT NOT NULL,

    rejected_at TEXT NOT NULL,

    notes TEXT,

    FOREIGN KEY (game_version_id)
        REFERENCES game_versions(id)
);
```

### BD-002

```sql
INSERT INTO rejected_cards
(
    original_card_code,
    game_version_id,
    position,
    mode,
    direction,
    rejection_reason,
    rejected_at,
    notes
)
VALUES
(
    'BD-027-002',
    2,
    'PG',
    'Rec',
    'Two-Way Guard',
    '2K27专属证据将高专精Lockdown方向指向SF/SG，与PG方向假设存在直接冲突',
    '2026-08-27',
    '不是单纯证据不足，而是存在反向证据，因此不进入Planner'
);
```

这个设计非常重要。

因为以后团队会问：

> “为什么没有PG Two-Way Guard？”

数据库能回答：

> 因为它被主动否决过。

而不是：

> 不知道，可能以前漏了。

---

# 二十八、Not Sure 不进入 Research Card

这是目前版本非常重要的设计。

用户：

```text
Position = Not sure
```

**不是一个 Build Direction。**

所以：

```text
Not sure
↓
不能生成 Research Card
↓
触发重新选择
```

例如：

```text
Pick the position you expect to play most often.
We'll give you a more relevant direction.
```

这样可以避免：

```text
Balanced Shooter
Balanced Defender
Balanced Build
```

这些没有证据来源的“伪方向”。

---

# 二十九、Planner Fallback 数据

建议单独建表。

```sql
CREATE TABLE planner_fallback_rules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    game_version_id INTEGER NOT NULL,

    condition_type TEXT NOT NULL,

    condition_json TEXT NOT NULL,

    action_type TEXT NOT NULL,

    action_payload_json TEXT,

    is_active INTEGER NOT NULL DEFAULT 1,

    priority INTEGER NOT NULL DEFAULT 100,

    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (game_version_id)
        REFERENCES game_versions(id)
);
```

---

# 三十、Fallback Seed

## Position Not Sure

```sql
INSERT INTO planner_fallback_rules
(
    game_version_id,
    condition_type,
    condition_json,
    action_type,
    action_payload_json,
    priority
)
VALUES
(
    2,
    'position_not_sure',
    '{"position":"not_sure"}',
    'reselect_prompt',
    '{"target_step":"position","message":"Pick the position you expect to play most often. We will give you a more relevant direction."}',
    10
);
```

---

## Mode Not Sure

```sql
INSERT INTO planner_fallback_rules
(
    game_version_id,
    condition_type,
    condition_json,
    action_type,
    action_payload_json,
    priority
)
VALUES
(
    2,
    'mode_not_sure',
    '{"mode":"not_sure","position":"set"}',
    'default_mode',
    '{"mode":"Rec","reason":"Rec has the broadest evidence coverage in the MVP dataset."}',
    20
);
```

---

## 没有匹配规则

```sql
INSERT INTO planner_fallback_rules
(
    game_version_id,
    condition_type,
    condition_json,
    action_type,
    action_payload_json,
    priority
)
VALUES
(
    2,
    'no_matching_rule',
    '{}',
    'show_adjacent_directions',
    '{"max_results":2,"recommendable_only":true}',
    100
);
```

注意：

这里不是：

```text
AI帮你猜一个Build
```

而是：

```text
没有匹配规则
↓
明确告诉用户
↓
展示最接近的已有方向
```

---

# 三十一、Conflicted 数据处理

数据库允许：

```text
verification_status = conflicted
```

但 Planner 有额外限制。

新增：

```sql
ALTER TABLE research_cards
ADD COLUMN allow_planner_recommendation INTEGER NOT NULL DEFAULT 0;
```

逻辑：

```text
Verified
    ↓
allow = 1

Pending
    ↓
根据人工审核
可能 = 1

Unverified
    ↓
allow = 0

Conflicted
    ↓
allow = 0
```

因此：

**Conflicted 永远不能作为默认推荐结果。**

---

# 三十二、Conflicted 前端行为

例如：

```text
Two-Way Wing

Confidence: Low

Evidence is currently inconsistent.

See supporting evidence
```

而不是：

```text
Recommended for you
```

更不能：

```text
Best Build
```

---

# 三十三、Analytics Events

MVP必须从第一天就记录行为。

```sql
CREATE TABLE analytics_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    session_id TEXT NOT NULL,

    event_name TEXT NOT NULL,

    game_version_id INTEGER,

    page_path TEXT,

    card_id INTEGER,

    properties_json TEXT,

    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (game_version_id)
        REFERENCES game_versions(id),

    FOREIGN KEY (card_id)
        REFERENCES research_cards(id)
);
```

---

# 三十四、核心事件

MVP只需要这些：

```text
page_view
planner_start
planner_question_answered
planner_completed
recommendation_viewed
evidence_opened
next_step_clicked
planner_restarted
```

不要一开始记录几十种事件。

---

# 三十五、Planner事件示例

用户进入：

```text
/nba-2k27/planner
```

记录：

```json
{
  "event_name": "planner_start",
  "game_version": "2K27"
}
```

用户选择：

```text
PG
```

记录：

```json
{
  "event_name": "planner_question_answered",
  "properties": {
    "question": "position",
    "value": "PG"
  }
}
```

最终：

```json
{
  "event_name": "planner_completed",
  "card_id": 1,
  "properties": {
    "position": "PG",
    "mode": "Rec",
    "priorities": [
      "shooting",
      "playmaking"
    ]
  }
}
```

---

# 三十六、版本隔离是最重要的数据库规则

以后2K28出来。

不能：

```sql
UPDATE research_cards
SET game_version_id = 3;
```

绝对禁止。

而应该：

```text
2K27
├── BD-027-001
├── BD-027-002
├── BD-027-003
├── BD-027-004
└── ...

2K28
├── BD-028-001
├── BD-028-002
├── BD-028-003
└── ...
```

即使：

```text
BD-027-003 Two-Way Wing
```

和

```text
BD-028-001 Two-Way Wing
```

方向名字一样，也必须是两个 Card。

---

# 三十七、最终数据库关系

最终形成：

```text
                    ┌─────────────────┐
                    │  game_versions  │
                    │                 │
                    │  2K26           │
                    │  2K27           │
                    │  2K28           │
                    └────────┬────────┘
                             │
             ┌───────────────┼────────────────┐
             ↓               ↓                ↓
      Research Cards    Planner Rules    Analytics
             │
             │
             ↓
      Research Evidence
             │
             ↓
       Source Domains
```

---

# 三十八、MVP数据规模

第一版不要追求“大数据库”。

建议：

| 数据               | MVP目标 |
| ---------------- | ----: |
| 游戏版本             |     3 |
| 正式 Research Card |     4 |
| 弱方向 Card         |     1 |
| Reject Card      |     1 |
| Planner Rule     |     4 |
| Fallback Rule    |     3 |
| Evidence         |    ≥8 |
| Priority         |     6 |
| Analytics Event  |     8 |

重点不是：

> “我们有多少Build。”

而是：

> **“我们有多少Build是有证据支撑、可以解释、可以追溯的。”**

---

# 三十九、MVP真正的数据链

最终一个用户请求：

```text
我打PG
↓
主要玩Rec
↓
我重视Shooting + Playmaking
```

系统执行：

```text
Planner Input
      ↓
game_version = 2K27
      ↓
查询 Planner Rules
      ↓
命中 BD-027-001
      ↓
查询 Research Card
      ↓
查询 Evidence
      ↓
计算/读取 Confidence
      ↓
输出
```

最终页面：

```text
Your Build Direction

SCORING PLAYMAKER

For:
Rec players who want to create offense
while keeping reliable shooting.

Strengths
• Playmaking
• Shot creation
• Floor spacing

Trade-offs
• Less defensive investment
• Smaller builds may sacrifice finishing

Confidence: Medium
Evidence: 2 sources

See supporting evidence
```

---

# 四十、2KBuildScout的数据库实际上分成三层

这是后续开发最应该牢记的。

### 第一层：事实

```text
Evidence
```

回答：

> 我们凭什么这么说？

---

### 第二层：判断

```text
Research Card
```

回答：

> 我们根据这些证据总结出了什么方向？

---

### 第三层：决策

```text
Planner Rule
```

回答：

> 用户的需求符合什么条件时，我们把哪个方向展示给他？

即：

```text
Evidence
   ↓
Research
   ↓
Decision
```

**不要把这三层混在一起。**

---

# 四十一、当前版本冻结建议

目前数据库建议正式冻结为：

```text
NBA 2K26
    archived

NBA 2K27
    early_access
    ↓
    4个可推荐方向
    1个弱方向
    1个被否决方向

NBA 2K28
    planned
    ↓
    暂无Research Card
    暂无Evidence
    暂无Planner Rule
```

这恰好体现我们之前确定的核心战略：

> **2KBuildScout不是一个“2K27网站”，而是一个持续跟随NBA 2K版本迭代的数据和决策平台。**

2K27只是第一套数据。

2K28到来时，不是重做网站，而是：

```text
创建新 Version
      ↓
重新 Research
      ↓
建立新 Research Cards
      ↓
建立新 Rules
      ↓
上线 /nba-2k28/
```

而2K27的数据继续保留。

---


