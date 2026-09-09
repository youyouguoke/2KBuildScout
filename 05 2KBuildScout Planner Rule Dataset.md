
# 2KBuildScout Planner Rule Dataset V1.1

**状态：MVP开发冻结版**

---

## 一、Planner到底干什么

用户输入三个东西：

```text id="7l6x2j"
1. Position
2. Mode
3. Priority
```

Planner不计算完整Build。

而是：

```text id="0l8v1r"
User Input
   ↓
Normalize
   ↓
Rule Matching
   ↓
Research Card
   ↓
Evidence Check
   ↓
Recommendation
   ↓
Trade-offs
   ↓
Next Step
```

最终回答的是：

> **“按照你的玩法，你更适合往哪个Build方向走？”**

而不是：

> “这是全网最强Build。”

---

# 二、输入数据结构

## 1. Position

MVP：

```text
PG
SG
SF
PF
C
Not sure
```

对应：

| 值       | 展示             |
| ------- | -------------- |
| PG      | Point Guard    |
| SG      | Shooting Guard |
| SF      | Small Forward  |
| PF      | Power Forward  |
| C       | Center         |
| UNKNOWN | Not sure       |

---

# 三、Mode

MVP：

```text
Rec
Park
Not sure
```

对应：

| 值       | 展示       |
| ------- | -------- |
| REC     | Rec      |
| PARK    | Park     |
| UNKNOWN | Not sure |

**不要在MVP阶段加入太多Mode。**

例如：

* Pro-Am
* MyCareer
* Theater
* 3v3
* 5v5

这些可以在Phase 1扩展。

---

# 四、Priority

MVP允许用户选择：

```text id="2g5d4w"
Shooting
Playmaking
Defense
Rebounding
Finishing
Ball Handling
```

建议：

**最多选择2个Priority。**

因为用户如果可以选择：

> Shooting + Playmaking + Defense + Rebounding + Finishing + Ball Handling

最后几乎任何Card都能匹配。

MVP的目标是：

> **逼用户表达真正的Build取舍。**

---

# 五、Priority标准化

用户输入：

```text
Shooting
```

内部统一：

```json
{
  "priority": "SHOOTING"
}
```

用户选择：

```text
Shooting + Playmaking
```

内部：

```json
{
  "priorities": [
    "SHOOTING",
    "PLAYMAKING"
  ]
}
```

顺序不重要。

也就是说：

```text
Shooting + Playmaking
```

和：

```text
Playmaking + Shooting
```

应该认为是同一个组合。

---

# 六、正式Rule Dataset

## R-001

```text id="sl8cti"
IF
Position = PG
AND
Mode = Rec
AND
Priority includes Shooting
AND
Priority includes Playmaking

THEN
BD-001
```

### 输出

```text
Scoring Playmaker
```

### Recommendation

> Your priorities point toward a Scoring Playmaker direction.

### 为什么

> This direction balances shooting and playmaking for a PG who wants to create offense without becoming a pure scoring specialist.

### Evidence状态

```text
Pending
Confidence: Medium
```

---

# 七、R-002

```text id="a3s1tu"
IF
Position = SG
AND
Mode = Park
AND
Priority includes Shooting
AND
Priority includes Ball Handling

THEN
BD-003
```

### 输出

```text
Shot-Creating Guard
```

### Recommendation

> Your priorities point toward a Shot-Creating Guard direction.

### Evidence

```text
Pending
Confidence: Low
```

因此UI必须带：

> Evidence is still developing for this direction.

---

# 八、R-003

这是MVP非常重要的一条。

```text id="8o9hpc"
IF
Position = SF
AND
Mode = Rec
AND
Priority includes Defense
AND
Priority includes Shooting

THEN
BD-004
```

### 输出

```text
Two-Way Wing
```

这是目前：

**MVP优先级最高的推荐方向之一。**

原因是当前2K27资料中，SF/Wing的攻防平衡方向获得了较好的交叉支持。与此同时，最新的2K27资料也强调Builder变化很大，因此我们仍然只把它作为“方向推荐”，而不是声称某个属性阈值已经确定。([Runeus][2])

---

# 九、R-004

```text id="q6r9k0"
IF
Position = C
AND
Mode = Rec
AND
Priority includes Defense
AND
Priority includes Rebounding

THEN
BD-006
```

### 输出

```text
Defensive Anchor
```

### Recommendation

> Your priorities point toward a Defensive Anchor direction.

---

# 十、为什么没有PF Rule？

这是**刻意的**。

目前：

```text
PF
+
Defense
+
Rebounding
```

对应BD-005。

但是：

```text
Recommendable = false
```

因此：

```text
PF + Rec + Defense + Rebounding
```

**不能直接输出 Defensive Big。**

而应该：

```text
No confident direct recommendation
```

这样做非常重要。

因为：

> Planner宁愿告诉用户“我们目前没有足够证据”，也不应该给一个看起来很专业、实际上证据不够的答案。

---

# 十一、Rule优先级

如果未来Card越来越多，会出现多个Rule同时命中的情况。

因此定义：

```text id="xg7i4e"
Priority
```

### Level 1 — Exact Match

Position + Mode + 两个Priority全部匹配。

```text
PG
+
Rec
+
Shooting
+
Playmaking
```

↓

BD-001

---

### Level 2 — Strong Match

Position + Mode匹配。

Priority有一个匹配。

例如：

```text
PG
+
Rec
+
Shooting
```

当前没有专门Rule。

**不能直接推荐BD-001。**

而是进入：

> Related direction

因为BD-001是基于两个Priority建立的。

---

### Level 3 — Related Match

Position相近、Mode相同，但Priority不同。

只能展示：

> Related direction

不能展示：

> Recommended for you

---

### Level 4 — No Match

完全没有匹配。

显示：

> We don't have a confident direction for this combination yet.

---

# 十二、Not Sure规则

这是上一轮评审重点要求解决的问题。

## Case A

```text
Position = Not sure
Mode = Rec
Priority = Shooting + Playmaking
```

### 不推荐

不能直接：

```text
→ Scoring Playmaker
```

因为：

> 用户连Position都没确定。

### 正确处理

显示：

> **Pick the position you expect to play most often.**

然后：

```text
Back to Position
```

---

# 十三、Position确定，Mode Not Sure

例如：

```text
PG
+
Not sure
+
Shooting + Playmaking
```

执行：

```text
Mode = Rec
```

作为默认兜底。

原因：

> Rec当前是我们的证据覆盖更完整的模式。

然后正常匹配：

```text
PG
+
Rec
+
Shooting
+
Playmaking
```

↓

BD-001

UI需要注明：

> We used Rec as the default mode because current evidence coverage is stronger there.

---

# 十四、Position + Mode都Not Sure

例如：

```text
Position = Not sure
Mode = Not sure
Priority = Shooting + Defense
```

**不推荐。**

显示：

> Pick a position first. A more specific choice will give you a more useful recommendation.

---

# 十五、一个非常重要的规则：Priority不能“脑补”

例如：

```text
PG
+
Rec
+
Shooting
```

不能因为：

> 大多数PG都需要Playmaking

就自动变成：

```text
Shooting + Playmaking
```

也不能：

```text
Defense
```

自动推断为：

```text
Defense + Rebounding
```

**用户没有选择的Priority，不得自动加入用户偏好。**

---

# 十六、无匹配时怎么办

例如用户：

```text
PF
Rec
Shooting + Ball Handling
```

目前没有对应Card。

输出：

```text
We don't have a confident direction
for this combination yet.
```

然后：

### Related Directions

可以显示最多2个相关Card。

例如：

```text
Two-Way Wing
```

但必须显示：

> Related direction — not a direct recommendation.

---

# 十七、Evidence Gate

这是Planner最重要的安全阀。

Recommendation输出前必须检查：

```text id="n5xtz9"
Research Card
       ↓
is_recommendable?
       ↓
YES
       ↓
Verification Status?
```

### Verified

```text
允许推荐
```

### Pending

```text
允许推荐
+
显示Evidence状态
```

### Unverified

```text
禁止直接推荐
```

### Conflicted

```text
禁止直接推荐
```

---

# 十八、最终推荐函数

可以直接给开发：

```text id="6l6x3c"
recommend(position, mode, priorities)
```

执行：

```text id="wdj4v0"
1. Normalize input
2. Resolve UNKNOWN
3. Find exact rules
4. Check Card status
5. Check recommendable
6. Rank candidates
7. Return recommendation
8. Return evidence metadata
9. Return trade-offs
10. Return next step
```

---

# 十九、伪代码

```javascript id="3q0e9c"
function recommend(input) {

  const normalized = normalize(input);

  if (normalized.position === "UNKNOWN") {
    return {
      type: "RESELECT_POSITION"
    };
  }

  if (normalized.mode === "UNKNOWN") {
    normalized.mode = "REC";
  }

  const rules = findMatchingRules(normalized);

  if (!rules.length) {
    return {
      type: "NO_CONFIDENT_MATCH",
      relatedDirections: findRelatedCards(normalized)
    };
  }

  const candidates = rules
    .map(rule => getResearchCard(rule.direction_id))
    .filter(card => card.is_recommendable)
    .filter(card =>
      card.verification_status === "VERIFIED" ||
      card.verification_status === "PENDING"
    );

  if (!candidates.length) {
    return {
      type: "NO_CONFIDENT_MATCH"
    };
  }

  const winner = rankCandidates(candidates)[0];

  return {
    type: "RECOMMENDATION",
    card: winner,
    evidence: winner.evidence,
    tradeOffs: winner.trade_offs,
    nextStep: getNextStep(winner)
  };
}
```

---

# 二十、推荐结果数据结构

开发最终拿到的结果应该类似：

```json id="d6p6am"
{
  "type": "RECOMMENDATION",
  "game_version": "NBA2K27",
  "card_id": "BD-004",
  "direction": "Two-Way Wing",
  "position": "SF",
  "mode": "Rec",
  "matched_priorities": [
    "Defense",
    "Shooting"
  ],
  "verification_status": "Pending",
  "confidence": "Medium",
  "strengths": [
    "Balanced defense",
    "Versatile wing coverage",
    "Reliable shooting"
  ],
  "trade_offs": [
    "Less specialized than a pure scorer",
    "Requires balanced attribute allocation"
  ],
  "evidence": [
    {
      "type": "Creator",
      "url": "..."
    }
  ]
}
```

---

# 二十一、Recommendation页面结构

用户最后看到的不是一堆数据库字段，而是：

```text
YOUR BUILD DIRECTION

Two-Way Wing

SF · Rec

Because you prioritized:

Defense
Shooting

────────────────

WHY THIS DIRECTION

...

────────────────

STRENGTHS

✓ Versatile defense
✓ Floor spacing
✓ Team-friendly role

────────────────

TRADE-OFFS

− Less specialized
− Requires balanced attributes

────────────────

EVIDENCE

Confidence: Medium

Evidence status: Pending

See supporting evidence →

────────────────

NEXT STEP

Explore this direction
```

---

# 二十二、不要做的事情

MVP Planner明确禁止：

### ❌ 自动生成完整Build

例如：

> 6'7" / 218 lbs / 7'0 wingspan

如果没有数据支撑，不能生成。

### ❌ 自动生成属性阈值

例如：

> 93 Three Point

没有验证就不能写。

### ❌ 自动生成Badge推荐

尤其是2K27现在Badge系统已经发生重大变化，官方确认有53个Badge、Badge Tokens和Synergy机制。([2K Newsroom][1])

所以MVP不要假装已经拥有完整Badge优化模型。

### ❌ “Best Build”

禁止。

### ❌ “Meta Build”

禁止。

### ❌ “Guaranteed”

禁止。

---

# 二十三、为什么现在这个规则设计反而更合理

2K27今年本身就比以前复杂。

官方已经确认：

```text
53 Badges
+
Badge Tokens
+
Synergy
+
Signature Blueprints
+
Cap Breakers
```

并且官方的NBA 2K HQ已经允许玩家直接创建完整MyPLAYER Build。([2K Newsroom][1])

所以我们**没有必要再做一个“山寨版官方Builder”**。

官方负责：

> **Build it**

竞品负责：

> **Show you builds**

而2KBuildScout应该负责：

> **Help you decide which direction makes sense for you.**

这才是我们真正的差异化。

---

# 二十四、Planner V1.1最终规则表

| Rule  | Position | Mode | Priority                 | Result | Status       |
| ----- | -------- | ---- | ------------------------ | ------ | ------------ |
| R-001 | PG       | Rec  | Shooting + Playmaking    | BD-001 | Active       |
| R-002 | SG       | Park | Shooting + Ball Handling | BD-003 | Active       |
| R-003 | SF       | Rec  | Defense + Shooting       | BD-004 | Active       |
| R-004 | C        | Rec  | Defense + Rebounding     | BD-006 | Active       |
| R-005 | PF       | Rec  | Defense + Rebounding     | BD-005 | **Disabled** |

因此目前：

**4条Active Recommendation Rules。**

---

# 二十五、现在整个MVP已经基本成型

我们现在已经有：

```text
2KBuildScout
│
├── PRD
│
├── MVP Product Specification
│
├── MVP Data Specification
│
├── Research Card Database V1.1
│
└── Planner Rule Dataset V1.1   ← 当前完成
```

