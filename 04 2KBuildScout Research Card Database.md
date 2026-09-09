
# 2KBuildScout Research Card Database V1.1

**Document Status：Frozen for MVP**

| 项目                         | 定义                     |
| -------------------------- | ---------------------- |
| Product                    | 2KBuildScout           |
| Database                   | Research Card Database |
| Version                    | V1.1                   |
| Current Game               | NBA 2K27               |
| Current Phase              | MVP / Early Access     |
| Last Updated               | 2026-08-27             |
| MVP Recommendable Cards    | 4                      |
| Review / Reference Cards   | 1                      |
| Removed Cards              | 1                      |
| Minimum Launch Requirement | ≥4个可推荐方向               |
| Evidence Principle         | Evidence First         |
| AI Generated Evidence      | 禁止                     |
| Fabricated URL             | 禁止                     |

---

# 一、Database总体结构

Research Card 不直接存“一个Build”，而是存一个**Build Direction**。

```text
Game Version
      ↓
Research Card
      ↓
Build Direction
      ↓
Planner Rule
      ↓
User Input
      ↓
Recommendation
```

例如：

```text
NBA 2K27
   ↓
BD-004
   ↓
Two-Way Wing
   ↓
SF + Rec + Defense/Shooting
   ↓
推荐给用户
```

---

# 二、正式Research Card

## BD-001 — Scoring Playmaker

| Field               | Value                 |
| ------------------- | --------------------- |
| Card ID             | BD-001                |
| Game Version        | NBA2K27               |
| Position            | PG                    |
| Mode                | Rec                   |
| Priority            | Shooting + Playmaking |
| Direction           | **Scoring Playmaker** |
| Display Priority    | 2                     |
| Recommendable       | Yes                   |
| Verification Status | Pending               |
| Confidence          | Medium                |
| Last Verified       | 2026-08-27            |

### Who is it for

适合希望在Rec中自己组织进攻，同时保留稳定外线得分能力的PG玩家。

不是纯投篮型，也不是纯组织型，而是希望在：

```text
Playmaking
+
Shooting
```

之间取得平衡的玩家。

### Priorities

```text
1. Playmaking
2. Shooting
```

重点关注：

* Ball Handle
* Passing
* Shot Creation
* Three Point Shooting
* Mid Range Shooting

### Strengths

* 持球突破后分球
* 外线牵制防守
* 自主创造进攻机会
* 可以承担主要持球组织任务

### Trade-offs

* 防守属性投入有限
* 小体型PG可能存在终结能力不足
* 如果过度追求投篮和控球，会进一步压缩防守投入

### Evidence

**Source 1**

Ludo Guide：

[Ludo Guide — NBA 2K27 Player Builds & Customization](https://www.ludo.guide/guide/nba-2k27/player-builds-customization/point-guard-builds?utm_source=chatgpt.com)

**Source 2**

Hone：

[Hone — NBA 2K27 Best Builds](https://hone.gg/blog/nba-2k27-best-builds/?utm_source=chatgpt.com)

### Evidence Assessment

两个独立来源对PG方向的总体判断存在一致性：

```text
PG
↓
Playmaking
+
Shooting
```

但目前并没有足够官方数据证明具体属性阈值。

因此：

```text
Verification = Pending
Confidence = Medium
```

### Planner Policy

**可以推荐。**

但不能出现：

> Best PG Build

或者：

> Meta PG Build

只能使用：

> Recommended Direction

---

# 三、BD-003 — Shot-Creating Guard

| Field               | Value                    |
| ------------------- | ------------------------ |
| Card ID             | BD-003                   |
| Game Version        | NBA2K27                  |
| Position            | SG                       |
| Mode                | Park                     |
| Priority            | Shooting + Ball Handling |
| Direction           | **Shot-Creating Guard**  |
| Display Priority    | 3                        |
| Recommendable       | Yes                      |
| Verification Status | Pending                  |
| Confidence          | Low-Medium               |
| Last Verified       | 2026-08-27               |

### Who is it for

适合：

* Park玩家
* 小场地对抗
* 喜欢自己持球
* 喜欢创造投篮机会
* 不希望完全依赖队友创造机会

### Priorities

```text
Shooting
+
Ball Handling
```

### Strengths

* 自主创造投篮空间
* 持球突破
* 变向
* 外线拉开空间
* 可以承担一定自主进攻任务

### Trade-offs

* 防守投入可能下降
* 小体型Build终结能力存在限制
* 过度偏向进攻会降低团队防守贡献

### Evidence

[Hone — NBA 2K27 Best Builds](https://hone.gg/blog/nba-2k27-best-builds/?utm_source=chatgpt.com)

### Evidence Assessment

这里需要特别注意：

**原始来源更接近“副控/外线协同型Guard”，并不是严格意义上的Park单打Build。**

所以我们没有把它标成：

```text
Verified
```

而是：

```text
Pending
Confidence = Low-Medium
```

### Planner Policy

允许推荐，但推荐页面必须显示：

> Evidence is still developing for this direction.

Phase 1继续补充Park场景独立证据。

---

# 四、BD-004 — Two-Way Wing

这是目前MVP里**证据质量最高的核心Card之一**。

| Field               | Value              |
| ------------------- | ------------------ |
| Card ID             | BD-004             |
| Game Version        | NBA2K27            |
| Position            | SF                 |
| Mode                | Rec                |
| Priority            | Defense + Shooting |
| Direction           | **Two-Way Wing**   |
| Display Priority    | 1                  |
| Recommendable       | Yes                |
| Verification Status | Pending            |
| Confidence          | Medium-High        |
| Last Verified       | 2026-08-27         |

### Who is it for

适合希望：

* 攻防两端都有贡献
* 能防守多个位置
* 有稳定外线投射
* 在Rec中提高团队适配性

的SF玩家。

### Priorities

```text
Defense
+
Shooting
```

### Strengths

* 攻防两端都有贡献
* 外线防守覆盖面较大
* 可以进行一定程度的换防
* 有外线投射能力
* Rec团队适配性较高

### Trade-offs

* 单项能力不一定达到极端水平
* 属性点不能无限集中
* 与纯Shooting或纯Lockdown相比，专精程度较低

### Evidence

来源1：

[Hone — NBA 2K27 Best Builds](https://hone.gg/blog/nba-2k27-best-builds/?utm_source=chatgpt.com)

来源2：

[NBA 2K27 ZenScript — Lockdown Defender Build Guide](https://www.nba2k27zenscript.com/blog/nba-2k27-lockdown-defender-build-guide/?utm_source=chatgpt.com)

### Evidence Assessment

两个独立来源对：

```text
SF / Wing
+
Defense
+
Shooting
```

这一方向存在较明显的一致性。

尤其是2K27专属Lockdown资料将高防守专精方向主要指向：

```text
SF / SG
```

因此可以支持：

> Two-Way Wing

作为一个相对保守的攻防平衡方向。

### Planner Policy

**MVP主推荐。**

可以作为默认推荐结果之一。

但仍然不能写：

> Best SF Build

而应该：

> Recommended Direction: Two-Way Wing

---

# 五、BD-005 — Defensive Big

这条Card保留，但**不进入MVP直接推荐规则**。

| Field               | Value                |
| ------------------- | -------------------- |
| Card ID             | BD-005               |
| Game Version        | NBA2K27              |
| Position            | PF                   |
| Mode                | Rec                  |
| Priority            | Defense + Rebounding |
| Direction           | **Defensive Big**    |
| Display Priority    | 5                    |
| Recommendable       | **No**               |
| Verification Status | Pending              |
| Confidence          | Low-Medium           |
| Last Verified       | 2026-08-27           |

### Who is it for

希望在Rec承担：

* 篮板
* 护框
* 协防
* 内线防守

而不是主要承担个人进攻任务的PF玩家。

### Priorities

```text
Defense
+
Rebounding
```

### Strengths

* 篮板
* 护框
* 协防
* 二次进攻机会

### Trade-offs

* 外线威胁较低
* 进攻创造能力有限
* 如果速度不足，换防外线可能成为弱点

### Evidence

来源1：

[NBA2KLab — Recommended PF Builds](https://www.nba2klab.com/recommended-pfs?utm_source=chatgpt.com)

来源2：

[Hone — NBA 2K27 Best Builds](https://hone.gg/blog/nba-2k27-best-builds/?utm_source=chatgpt.com)

### Evidence Assessment

目前可以看到两个来源对PF防守/篮板方向存在一定一致性。

但是：

```text
NBA2KLab
→ Defensive / Rebounding PF

Hone
→ 更偏 Stretch / Versatile PF
```

两者不是完全同质。

因此：

```text
Pending
+
Low-Medium
```

### Planner Policy

**禁止作为MVP直接推荐。**

只能作为：

```text
Related Direction
```

或者：

```text
Explore another direction
```

出现。

这样做的原因不是认为它一定错误，而是：

> 我们目前没有足够证据把它提升为主推荐。

---

# 六、BD-006 — Defensive Anchor

这是第二个MVP核心Card。

| Field               | Value                |
| ------------------- | -------------------- |
| Card ID             | BD-006               |
| Game Version        | NBA2K27              |
| Position            | C                    |
| Mode                | Rec                  |
| Priority            | Rebounding + Defense |
| Direction           | **Defensive Anchor** |
| Display Priority    | 1                    |
| Recommendable       | Yes                  |
| Verification Status | Pending              |
| Confidence          | Medium-High          |
| Last Verified       | 2026-08-27           |

### Who is it for

适合希望在Rec承担：

```text
篮板
+
护框
+
内线防守
```

而不是主要依赖持球进攻的C玩家。

### Priorities

```text
Rebounding
+
Defense
```

### Strengths

* 防守篮板
* 进攻篮板
* 护框
* 盖帽
* 内线终结

### Trade-offs

* 外线威胁弱
* 换防到外线时速度可能成为问题
* 进攻创造能力有限

### Evidence

来源1：

[NBA2KLab — Recommended Centers](https://www.nba2klab.com/recommended-centers?utm_source=chatgpt.com)

来源2：

[NBA 2K27 ZenScript — Best Center Build](https://www.nba2k27zenscript.com/blog/nba-2k27-best-center-build-zen-script-settings/?utm_source=chatgpt.com)

### Evidence Assessment

两个独立来源对：

```text
C
+
Defense
+
Rebounding
```

方向高度一致。

同时NBA2KLab存在实际Builder数据库，因此相较于单纯创作者文章，证据权重更高。

### Planner Policy

**MVP主推荐。**

---

# 七、已删除 Card

## BD-002 — Two-Way Guard

```text
PG
+
Rec
+
Defense / Playmaking
```

### Status

**REMOVED**

### 原因

不是简单的：

```text
Evidence不足
```

而是发现了：

```text
2K27专属资料
        ↓
Lockdown Defender
        ↓
推荐位置主要为 SF / SG
```

这与：

```text
PG
+
高防守投入
```

的原始假设存在方向冲突。

因此按照：

> Evidence First

原则：

**删除，而不是标Unverified继续凑数量。**

这条记录保留在数据库的`removed_cards`中，用于记录研究决策。

---

# 八、MVP正式推荐Card

最终MVP不是6个，而是：

```text
┌─────────────────────────┐
│     2KBuildScout MVP     │
├─────────────────────────┤
│ BD-001  Scoring Playmaker│
│ BD-003  Shot-Creating Guard│
│ BD-004  Two-Way Wing     │
│ BD-006  Defensive Anchor │
└─────────────────────────┘
```

即：

### **4个正式推荐方向**

| Card   | Position | Mode | Priority                 | Confidence  | MVP |
| ------ | -------- | ---- | ------------------------ | ----------- | --- |
| BD-001 | PG       | Rec  | Shooting + Playmaking    | Medium      | ✅   |
| BD-003 | SG       | Park | Shooting + Ball Handling | Low-Medium  | ✅   |
| BD-004 | SF       | Rec  | Defense + Shooting       | Medium-High | ✅   |
| BD-006 | C        | Rec  | Rebounding + Defense     | Medium-High | ✅   |
| BD-005 | PF       | Rec  | Defense + Rebounding     | Low-Medium  | ❌   |

---

# 九、Verification Status正式定义

以后数据库只能使用下面四种状态。

| Status         | 含义                        | 是否可以推荐 |
| -------------- | ------------------------- | ------ |
| **Verified**   | 有足够强的独立证据或实测支持            | ✅      |
| **Pending**    | 有方向性证据，但2K27数据仍在变化/缺少充分验证 | ✅/⚠️   |
| **Unverified** | 缺少可信证据                    | ❌      |
| **Conflicted** | 不同可信来源出现明显冲突              | ❌      |

另外：

```text
Removed
```

不是Verification Status，而是Card生命周期状态。

---

# 十、Confidence正式定义

统一三档：

```text
High
Medium
Low
```

不再出现：

```text
Low-Medium
Medium-High
Strong
Very High
Very Confident
```

否则开发和前端会出现枚举不一致。

因此当前数据应该进一步规范成：

| Card   | 当前判断        | 数据库存储    |
| ------ | ----------- | -------- |
| BD-001 | Medium      | `Medium` |
| BD-003 | Low-Medium  | `Low`    |
| BD-004 | Medium-High | `Medium` |
| BD-005 | Low-Medium  | `Low`    |
| BD-006 | Medium-High | `Medium` |

**注意：Evidence描述可以写得更细，但机器字段只允许三档。**

---

# 十一、Research Card Evidence模型

每条Card至少支持：

```json
{
  "evidence": {
    "source_type": "Creator",
    "source_url": "...",
    "source_title": "...",
    "published_at": "...",
    "checked_at": "2026-08-27",
    "claim": "...",
    "supports": true,
    "evidence_strength": "Medium"
  }
}
```

Source Type统一：

```text
Official
Community
Creator
Testing
Editorial
Tool
```

---

# 十二、Path B特殊规则

如果Day 0发现：

```text
无法访问NBA 2K27
```

进入：

> **Pre-launch / Information MVP**

此时：

### 禁止

```text
Evidence Source = Testing
```

只能使用：

```text
Official
Community
Creator
Editorial
Tool
```

同时禁止：

> We tested this build

> In our gameplay test

> Confirmed in-game

之类的表达。

---

# 十三、Conflicted处理规则

这是数据库里非常重要的一条。

如果：

```text
Source A → 推荐方向A

Source B → 推荐方向B
```

且两个来源都具备一定可信度，则：

```text
Verification Status
        ↓
Conflicted
```

### Planner行为

**不直接推荐Conflicted Card。**

例如：

```text
User
 ↓
SF + Rec + Defense
 ↓
BD-XXX
 ↓
Conflicted
```

不能：

> Recommended: XXX

而应该：

> **We found conflicting information for this direction.**

然后：

```text
See supporting evidence
```

或者返回：

```text
closest supported direction
```

---

# 十四、Not Sure规则

MVP阶段**不再创建假的Balanced Shooter / Balanced Defender Research Card**。

### Position = Not sure

直接：

> Pick the position you expect to play most often. We'll give you a more relevant direction.

回到Position。

### Mode = Not sure

如果Position确定：

```text
Mode = Rec
```

作为默认兜底。

但必须明确：

> Rec is being used as the default because current evidence coverage is stronger.

### Position + Mode均Not sure

不推荐。

直接：

> Pick a position first. A more specific choice will give you a more useful recommendation.

---

# 十五、无匹配规则

这是MVP必须支持的情况。

例如：

```text
PF
+
Park
+
Shooting
```

目前没有对应Card。

**不能生成一个新的Build Direction。**

显示：

> We don't have a confident direction for this combination yet.

然后：

```text
Closest supported directions
```

最多展示2个：

```text
BD-004 Two-Way Wing
BD-006 Defensive Anchor
```

但必须明确：

> These are related directions, not a direct recommendation for your exact setup.

---

# 十六、数据库生命周期

这一点必须从现在就设计好。

不要：

```text
2K27 Research Cards
```

而要：

```text
Research Cards
│
├── NBA2K26
│   ├── BD-...
│   └── BD-...
│
├── NBA2K27
│   ├── BD-001
│   ├── BD-003
│   ├── BD-004
│   ├── BD-005
│   └── BD-006
│
└── NBA2K28
    └── TBD
```

**绝对不能因为2K28发布而修改2K27原数据。**

2K28应该新增：

```text
game_version = NBA2K28
```

然后重新Research。

---

# 十七、建议的数据表结构

数据库层建议至少拆成：

```text
games
    ↓
research_cards
    ↓
research_evidence
    ↓
planner_rules
```

### games

```text
id
slug
name
version
status
release_date
created_at
updated_at
```

例如：

```text
nba2k27
NBA 2K27
2027
early_access
```

---

### research_cards

```text
id
game_id
position
mode
direction
who_is_it_for
priorities
strengths
trade_offs
verification_status
confidence
is_recommendable
display_priority
last_verified
notes
created_at
updated_at
```

---

### research_evidence

```text
id
research_card_id
source_type
source_url
source_title
claim
evidence_strength
published_at
checked_at
notes
```

这样以后2K28发布时，只需要：

```text
games
  ↓
NBA2K28
  ↓
Research Cards
  ↓
Evidence
```

整个Planner代码不需要重写。

---

# 十八、V1.1冻结版规则

最终建议把下面这几条作为数据库的**不可违反原则**：

### Rule 1

**没有证据，不生成Recommendation。**

### Rule 2

**不因为“至少需要6条”而降低Evidence标准。**

### Rule 3

**2K27证据不能自动变成2K28证据。**

### Rule 4

**Evidence只证明方向，不自动证明具体Attribute Threshold。**

### Rule 5

**Pending ≠ Verified。**

### Rule 6

**Conflicted不得作为直接推荐。**

### Rule 7

**Unverified不得作为MVP主推荐。**

### Rule 8

**Removed Card必须保留删除原因。**

### Rule 9

**Planner只能推荐已有Research Card，不允许现场生成新的Build Direction。**

### Rule 10

**AI不能创造Evidence、Source URL、Testing结果或Verification Status。**

---

## 最终MVP数据状态

目前我们实际上已经得到一个很重要的结论：

> **MVP不需要为了“看起来丰富”而塞6～8个Build。4个真正能站住脚的方向已经足够上线。**

当前核心产品就是：

**PG → Scoring Playmaker**

**SG → Shot-Creating Guard**

**SF → Two-Way Wing**

**C → Defensive Anchor**

而PF暂时不给强推荐。

这反而符合 **2KBuildScout** 的核心定位：**不是告诉用户“网上哪个Build最强”，而是根据用户的玩法偏好，在当前证据能够支持的范围内，诚实地告诉他“你更适合往哪个方向Build”。**

下一步就应该基于这份数据库，继续产出 **《2KBuildScout Planner Rule Dataset V1.1》**，把这4张Card真正转换成开发可以直接执行的 `Input → Rule → Card → Output` 规则表。
