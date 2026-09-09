
---

# 2KBuildScout MVP 前端 UI 设计规格书 V1.0

## 1. 产品 UI 定位

### 产品名称

**2KBuildScout**

### 核心产品

**NBA 2K Build Decision Tool**

不是：

* Best Builds 网站
* Build 排行榜
* Badge 数据库
* 属性计算器
* AI Build Generator

而是：

> **帮助玩家快速判断“哪一种 Build Direction 更适合我”。**

---

# 2. 核心用户路径

```text
                2KBuildScout
                     │
                     ▼
              Landing Page
                     │
                     ▼
              Start Planner
                     │
                     ▼
       ┌──────────────────────┐
       │ Q1 Position           │
       │ PG / SG / SF / PF / C │
       └──────────────────────┘
                     │
                     ▼
       ┌──────────────────────┐
       │ Q2 Mode               │
       │ Rec / Park / Pro-Am   │
       └──────────────────────┘
                     │
                     ▼
       ┌──────────────────────┐
       │ Q3 Priority           │
       │ Shooting / Defense…  │
       └──────────────────────┘
                     │
                     ▼
             Recommendation
                     │
          ┌──────────┴──────────┐
          ▼                     ▼
       Why this?            Trade-offs
          │                     │
          └──────────┬──────────┘
                     ▼
                Next Step
```

整个 MVP **不需要登录、不需要复杂 Dashboard、不需要 AI Chat**。

---

# 2. 页面结构

MVP 建议只做：

```text
/
├── /nba-2k27/builder
├── /nba-2k27/builder-app
├── /nba-2k27/guides
│
└── /about
```

但这里需要再次明确一个原则：

### `/builder`

SEO入口页。

解决：

> What kind of 2K27 build should I make?

### `/builder-app`

真正的 Planner。

解决：

> 帮我判断应该走哪个方向。

---

# 3. 全站视觉方向

我建议不要做传统的：

> 黑底 + 紫色 + 电竞风 + 满屏篮球图片

这种设计。

因为 NBA 2K Build 网站已经非常多。

2KBuildScout应该做：

> **Sports Analytics + Product Tool**

感觉。

---

## 视觉关键词

```text
Clean
Technical
Fast
Confident
Data-driven
Editorial
Modern
```

可以参考：

* Linear
* Vercel
* Notion
* Stripe
* ESPN Stats 页面

而不是游戏论坛。

---

# 4. Color System

推荐：

### Primary

```text
Black / Near Black
#111111
```

### Background

```text
#F7F7F5
```

### Card

```text
#FFFFFF
```

### Border

```text
#E5E5E5
```

### Primary Accent

```text
#2563EB
```

### Success

```text
#16A34A
```

### Warning

```text
#D97706
```

### Muted

```text
#737373
```

---

# 5. Typography

推荐：

### 英文

**Inter**

或者：

**Geist**

### 标题

```text
font-weight: 700
letter-spacing: -0.03em
```

### Body

```text
16px
line-height: 1.6
```

---

# 6. Header

非常简单。

```text
┌──────────────────────────────────────────────────────────────┐
│  2KBuildScout       2K27 Builds   Planner   Guides   About   │
│                                                   [Start]   │
└──────────────────────────────────────────────────────────────┘
```

Logo：

```text
2KBuildScout
```

不要：

```text
2K27BuildScout
```

这是我们之前已经确定的长期架构原则。

---

# 7. Landing Page

这是最重要的 SEO + 产品入口页面。

---

## Hero

建议：

```text
NBA 2K27 Build Decisions,
Made Simpler.

Find a build direction based on
how you actually want to play.

[ Start Build Planner ]
```

下面：

```text
No AI guesswork.
No “best build” hype.
Just clear trade-offs.
```

这里非常重要。

不要写：

> Find the BEST NBA 2K27 Build

而应该写：

> Find a Build Direction That Fits Your Playstyle

---

# 8. Hero下面增加三个步骤

```text
01
Choose your position

PG · SG · SF · PF · C


02
Tell us how you play

Rec · Park · Pro-Am


03
Choose what matters most

Shooting · Defense · Playmaking
```

视觉上形成：

```text
POSITION
    ↓
MODE
    ↓
PRIORITY
    ↓
DIRECTION
```

这其实就是我们整个产品的核心模型。

---

# 9. Landing Page增加“不是Best Builds”的解释

这是差异化的重要部分。

建议设计成一个横向模块：

```text
Most build sites ask:

“What is the best build?”

We ask:

“What are you trying to do?”

Because every build has a trade-off.
```

然后：

```text
Shooting ↑
      ↓
Defense ↓

Defense ↑
      ↓
Creation ↓
```

最后：

> **2KBuildScout helps you understand the trade-off before you commit.**

这句话非常重要。

---

# 10. Planner 页面

这是整个 MVP 的核心。

URL：

```text
/nba-2k27/builder-app
```

---

# 11. Planner Header

顶部：

```text
2KBuildScout

NBA 2K27 Build Planner

Step 1 of 3
```

Progress：

```text
●────────○────────○
Position   Mode   Priority
```

---

# 12. Q1 Position

页面中央：

```text
What position do you want to play?

Choose the position you'll play most often.
```

五个大卡片：

```text
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│   PG   │ │   SG   │ │   SF   │ │   PF   │ │    C   │
│ Point  │ │ Shoot. │ │ Small  │ │ Power  │ │ Center │
│ Guard  │ │ Guard  │ │ Forward│ │ Forward│ │        │
└────────┘ └────────┘ └────────┘ └────────┘ └────────┘
```

最后：

```text
Not sure
```

但 **Not sure 不应该与5个Position拥有完全相同的视觉权重**。

可以设计成：

```text
Not sure where you'll play?
```

小按钮。

点击以后：

> Pick the position you expect to play most often.
> We'll give you a more relevant direction.

---

# 13. Q2 Mode

```text
Where will you play most?

┌────────────────────┐
│ Rec                │
│ 5v5 team basketball│
└────────────────────┘

┌────────────────────┐
│ Park               │
│ Fast-paced 3v3     │
└────────────────────┘

┌────────────────────┐
│ Pro-Am             │
│ Organized 5v5      │
└────────────────────┘

Not sure
```

这里不要写复杂说明。

用户应该 **2秒内理解**。

---

# 14. Q3 Priority

这是整个产品最关键的一页。

标题：

> **What matters most to you?**

副标题：

> Pick up to 2.

六个选项：

```text
Shooting
Defense
Playmaking
Finishing
Rebounding
Ball Handling
```

视觉：

```text
┌────────────────┐
│ ✓ Shooting     │
│ Reliable shot  │
└────────────────┘

┌────────────────┐
│   Defense      │
│ Stay in front  │
└────────────────┘
```

最多选择两个。

---

# 15. 不要出现“属性点”

MVP阶段不要问：

```text
Three Point = ?
Ball Handle = ?
Speed = ?
```

因为这会把产品变成：

> Build Calculator

而不是：

> Build Decision Tool

这是非常重要的产品边界。

---

# 16. Recommendation Page

用户完成第三步以后：

**不要出现“Loading AI…”**

直接进入结果。

---

## 页面顶部

```text
YOUR BUILD DIRECTION

Two-Way Wing

For an SF playing Rec
with Defense + Shooting as priorities.
```

下面：

```text
Confidence
MEDIUM-HIGH

Evidence
2 independent sources
```

---

# 17. Recommendation Card

视觉核心：

```text
┌────────────────────────────────────────────┐
│                                            │
│  RECOMMENDED DIRECTION                     │
│                                            │
│  Two-Way Wing                              │
│                                            │
│  A balanced wing built to contribute       │
│  on both ends without needing the ball.    │
│                                            │
│  ─────────────────────────────────────     │
│                                            │
│  BEST FOR                                  │
│  Rec · SF · Defense + Shooting             │
│                                            │
└────────────────────────────────────────────┘
```

---

# 18. Strengths

下面三个：

```text
STRENGTHS

✓ Two-way impact
✓ Switchable defense
✓ Reliable spacing
```

不要用大量图标。

保持文字和数据工具感。

---

# 19. Trade-offs

这是我们的核心差异化。

一定要单独做一个区域：

```text
TRADE-OFFS

You won't maximize every category.

Defense + Shooting usually means
less investment in elite self-creation
or interior finishing.
```

甚至可以视觉化：

```text
Your priority

Defense       ██████████
Shooting      █████████
Creation      ██████
Finishing     █████
```

注意：

**这里不能出现未经验证的具体属性数字。**

可以做相对表达。

---

# 20. Why this direction?

这是用户真正想知道的：

> 为什么推荐这个？

设计：

```text
WHY THIS?

You chose:

SF
Rec
Defense + Shooting

This direction matches those priorities
because it emphasizes perimeter defense
and spacing without requiring primary
ball-handling responsibility.
```

这是规则引擎最重要的输出。

---

# 21. Evidence

建议设计成：

```text
EVIDENCE

2 independent sources

● Creator
● Builder / Tool

Last reviewed
Aug 28, 2026

[See supporting evidence]
```

点击展开：

```text
Source 1
Hone
2K27 Build Guide

Source 2
NBA 2K27 Build Guide

[Open Source]
```

**不要默认把URL长串显示出来。**

---

# 22. Confidence

建议统一成：

```text
Confidence: Medium-High
```

并提供解释：

```text
Based on multiple independent sources,
but 2K27 is still in its early release stage.
```

---

# 23. Pending 状态

如果：

```text
Verification Status = Pending
```

用户看到：

```text
EARLY DATA

This direction is supported by current
2K27 sources, but the game is still early.
We'll update this recommendation as
more evidence becomes available.
```

这样非常符合我们的品牌定位：

> **我们承认数据会变化。**

---

# 24. Conflicted 状态

如果未来出现：

```text
Verification Status = Conflicted
```

不要正常显示成：

> Recommended Build

而是：

```text
INFORMATION CONFLICT

Current sources don't fully agree on
this direction.

Confidence: Low

[See supporting evidence]
```

然后：

```text
Explore another direction
```

作为主要 CTA。

---

# 25. Next Step

MVP 不要直接做：

> Build MyPlayer

也不要做：

> Generate Full Build

而是：

```text
WHAT NEXT?

You have a direction.
Now verify the details before committing.

[ Explore Build Details ]

[ Compare Another Direction ]
```

如果暂时没有真正的 Build Details 工具：

```text
[ View Supporting Evidence ]
```

即可。

不要为了 CTA 而造不存在的功能。

---

# 26. Recommendation 页面底部

增加：

```text
Not the right direction?

[ Start over ]

or

[ Try another priority ]
```

让用户可以重新规划。

---

# 27. “No Match”页面

这是必须设计的。

比如：

```text
We don't have enough evidence
for this combination yet.

That's better than making one up.

You can:

[ Explore closest supported directions ]

or

[ Try another combination ]
```

这句话实际上就是2KBuildScout的品牌价值观。

---

# 28. Research Card前端展示

未来 Guides 页面可以直接复用。

例如：

```text
┌──────────────────────────────────────┐
│ TWO-WAY WING                         │
│ SF · Rec                             │
│                                      │
│ Defense + Shooting                   │
│                                      │
│ Confidence  Medium-High              │
│                                      │
│ Best for:                             │
│ Players who want two-way impact      │
│ without primary ball-handling.      │
│                                      │
│ [View Evidence]                      │
└──────────────────────────────────────┘
```

---

# 29. Mobile UI

这个产品**必须 Mobile First**。

因为用户很可能：

> 手机上查Build → 同时打开NBA 2K Builder

所以 Planner 在手机上：

```text
┌──────────────────────┐
│ 2KBuildScout          │
│                      │
│ Step 1 of 3          │
│ ●────○────○           │
│                      │
│ What position?       │
│                      │
│ ┌──────────────────┐ │
│ │ PG               │ │
│ └──────────────────┘ │
│                      │
│ ┌──────────────────┐ │
│ │ SG               │ │
│ └──────────────────┘ │
│                      │
│ ┌──────────────────┐ │
│ │ SF               │ │
│ └──────────────────┘ │
│                      │
│ ┌──────────────────┐ │
│ │ PF               │ │
│ └──────────────────┘ │
│                      │
│ ┌──────────────────┐ │
│ │ C                │ │
│ └──────────────────┘ │
│                      │
└──────────────────────┘
```

不要做复杂侧边栏。

---

# 30. Desktop UI

Desktop 可以使用：

```text
        ┌─────────────────────────────┐
        │                             │
        │     What position?          │
        │                             │
        │  ┌────┐ ┌────┐ ┌────┐      │
        │  │ PG │ │ SG │ │ SF │      │
        │  └────┘ └────┘ └────┘      │
        │                             │
        │  ┌────┐ ┌────┐             │
        │  │ PF │ │ C  │             │
        │  └────┘ └────┘             │
        │                             │
        └─────────────────────────────┘
```

页面最大宽度：

```text
max-width: 1100px
```

Planner核心区域：

```text
max-width: 720px
```

避免整个屏幕铺满。

---

# 31. 动效

只做轻量动效。

推荐：

* Card hover
* Selection transition
* Progress transition
* Recommendation reveal

不要：

* 粒子
* 篮球旋转
* 大量3D
* 页面加载动画
* AI打字机效果

因为我们不是游戏官网。

---

# 32. UI 不应该出现的东西

MVP明确禁止：

```text
❌ AI Chat
❌ “Best Build”
❌ Overall Rating
❌ Meta Score
❌ 99 OVR
❌ 假属性截图
❌ 未验证的Badge Threshold
❌ 虚构的Gameplay Screenshot
❌ “Guaranteed”
❌ “100% Best”
❌ “Meta Build”
```

尤其：

> **不要为了让页面看起来“专业”，随便放NBA 2K游戏截图。**

没有真实授权/真实来源，就不用。

---

# 33. MVP UI 页面优先级

| 页面               | 优先级 |     MVP |
| ---------------- | --: | ------: |
| Landing          |  P0 |      必须 |
| Planner          |  P0 |      必须 |
| Recommendation   |  P0 |      必须 |
| Evidence         |  P0 |      必须 |
| No Match         |  P0 |      必须 |
| Mobile           |  P0 |      必须 |
| About            |  P1 |      可选 |
| Guides           |  P1 | Phase 1 |
| Build Database   |  P2 |      不做 |
| Build Calculator |  P2 |      不做 |
| AI Assistant     |  P2 |      不做 |

---

# 34. 最终 UI 信息架构

```text
                    2KBuildScout
                         │
             ┌───────────┴───────────┐
             │                       │
          Explore                 Planner
             │                       │
         Guides              Position → Mode
                                     ↓
                                  Priority
                                     ↓
                              Decision Engine
                                     ↓
                            Recommendation Card
                                     │
                 ┌───────────────────┼─────────────────┐
                 ↓                   ↓                 ↓
               Why              Trade-offs         Evidence
                 │                   │                 │
                 └───────────────────┼─────────────────┘
                                     ↓
                                  Next Step
```

---

# 35. 最重要的一条 UI 原则

我建议把这一句话直接写进前端执行规格：

> **2KBuildScout UI should make the decision feel simple, while making the reasoning visible.**

中文就是：

> **让用户很容易做决定，但不能让用户看不见我们为什么这么推荐。**

所以首页可以非常简单：

```text
What position?
      ↓
Where do you play?
      ↓
What matters?
      ↓
Your direction
```

但结果页一定要把：

```text
Why
+
Strengths
+
Trade-offs
+
Evidence
+
Confidence
```

讲清楚。

这就是我们和 NBA2KLab、My2KBuilder、各种“Best Builds”网站真正应该拉开的产品差异。

---

