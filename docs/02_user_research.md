# 用户调研与案例库 (User Research)

> **文档类型**: 合并文档
> **合并来源**: `user_insights_cn_antigravity.md` + `user_cases_db_cn_antigravity.md`
> **Author**: Antigravity (Google DeepMind)
> **最后更新**: 2025-12-30

---

## Part 1: 用户洞察总结

### 来源：Reddit 讨论帖分析
**话题**: "找专业摄影师拍约会软件照片值得吗？"

### 1. 专业照片的价值
*   **审美代偿**: 很多男性缺乏选择"吸引异性照片"的审美能力。专业摄影师提供了**"女性视角"的选片眼光**。
*   **数据说话**: 有用户反馈雇佣专业摄影师后，匹配率显著提升。

### 2. "摆拍"的恐怖谷效应
*   **僵硬感**: 如果照片太刻意，会给用户带来负面印象。
*   **女性视角的反感**: 过度专业的照片反而是**"扣分项"**，显得太刻意、太绝望。

### 3. "抓拍感"是最高标准
*   **理想状态**: 最好的照片是**"看起来像抓拍，但实际上经过精心设计"**。
*   **自然真实**: 照片应该像是由朋友在聚会、出游时用手机随手拍下的。

### 4. 核心洞察
1.  **必须引入"女性视角"**: AI 需要针对女性觉得有吸引力的特质优化
2.  **极致的自然感 (Candid-Maxxing)**: 生成结果必须**去影楼风**
3.  **场景即人设**: 背景比人脸更重要

---

## Part 2: Reddit 用户案例库 (23 Cases)

### 核心痛点 1: 没朋友帮忙拍照 (The "No Photographer" Narrative)

| Case  | 来源                                                                       | 用户原话                                                                                    | 洞察                                 |
| ----- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------ |
| **1** | [r/Tinder](https://www.reddit.com/r/Tinder/comments/16g4z3y/)              | "I don't have friends that I hang out with enough to take pictures. It feels weird to ask." | 男性社交规范使得"互相拍照"显得很奇怪 |
| **2** | [r/dating_advice](https://www.reddit.com/r/dating_advice/comments/o4a8e2/) | "I do a lot of things alone. All my photos are selfies where my face is distorted."         | 独立的生活方式反而成为劣势           |
| **3** | [r/Bumble](https://www.reddit.com/r/Bumble/comments/12b8z5x/)              | "I bought a tripod. I felt so judged by people walking by."                                 | 社会评价焦虑阻止了用户使用三脚架     |

### 核心痛点 2: 直男审美灾难 (The "Male Gaze" Mistake)

| Case  | 来源                                                                      | 用户原话                                                             | 洞察                                 |
| ----- | ------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------ |
| **4** | [r/AskWomen](https://www.reddit.com/r/AskWomen/comments/15d9a8y/)         | "A shirtless mirror selfie in a dirty locker room just looks gross." | 男性认为展示肌肉=力量；女性认为=自恋 |
| **5** | [r/Tinder](https://www.reddit.com/r/Tinder/comments/14f7b2x/)             | "Holding a dead fish just isn't the vibe."                           | 钓鱼/打猎照片是减分项                |
| **6** | [r/OnlineDating](https://www.reddit.com/r/OnlineDating/comments/18j9c2k/) | "Why do guys think staring blankly looks cool? It looks scary."      | 男性试图表现"深沉"，被解读为"危险"   |
| **7** | [r/Bumble](https://www.reddit.com/r/Bumble/comments/11x5y3z/)             | "If I can't see your eyes, automatic left swipe."                    | 墨镜被视为"不诚实"的信号             |

### 核心痛点 3: 摄影技术带来的颜值降级

| Case  | 来源                                                          | 用户原话                                                                         | 洞察                         |
| ----- | ------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------- |
| **8** | [r/dating](https://www.reddit.com/r/dating/comments/17k2x5y/) | "He was a solid 8/10 but his pictures made him look like a 4."                   | 糟糕的拍照技术导致"颜值降级" |
| **9** | [r/Tinder](https://www.reddit.com/r/Tinder/comments/13m8b5x/) | "When my friends take photos, they catch me mid-sentence or with a double chin." | 朋友不是专业摄影师           |

### 专业摄影验证案例

| Case   | 来源                                                          | 数据/建议                                                 |
| ------ | ------------------------------------------------------------- | --------------------------------------------------------- |
| **10** | [r/Tinder](https://www.reddit.com/r/Tinder/comments/15n9c8y/) | "Went from 1-2 matches/week to 5-10/day after pro photos" |
| **11** | [r/Bumble](https://www.reddit.com/r/Bumble/comments/16p2y3z/) | "Use 1 pro headshot + 3-4 high-quality candids"           |

### 快速参考 (Cases 12-18)
- **12**: 只有大头照，不知道身材 (Selfie Fatigue)
- **13**: 截掉前女友肩膀 = 红旗 (The Ex-Girlfriend Crop)
- **14**: 背景脏乱差 = 直接判死刑 (Messy Room)
- **15**: 车内自拍 = 最低努力 (Car Selfies)
- **16**: 只有仰拍 = 怀疑隐瞒身高 (Height Fishing)
- **17**: 第一张是合照 = 不知道是谁 (Group Photo Confusion)
- **18**: Snapchat 滤镜 = 幼稚 (Too Many Filters)

---

## Part 3: 竞品用户案例 (Sway AI App Store)

> 来自 Sway AI App Store 评论 (2024-2025)

### 差评案例
| Case   | 问题         | 用户原话                                                                            |
| ------ | ------------ | ----------------------------------------------------------------------------------- |
| **19** | 身体比例扭曲 | "My body was rendered super skinny and unrealistic, hands were distorted"           |
| **20** | 无法选场景   | "They don't let you chose where to make the photo. All with wine and I don't drink" |
| **21** | 多层付费墙   | "Paid $7 then pay extra for photo packs... it's a money trap"                       |

### 好评案例
| Case   | 亮点     | 用户原话                                                                 |
| ------ | -------- | ------------------------------------------------------------------------ |
| **22** | 真实感   | "The photos weren't just nice pics—they were me. Everything looked real" |
| **23** | 精准定位 | "Helps men like me that don't have many good pictures"                   |

---

## 总结

> 市场不仅需要"清晰的照片"，更需要"具有社交智慧的照片"。用户（尤其是男性）在**获取这些照片的途径**上存在巨大的断层。

---

*本文档合并自 user_insights 和 user_cases_db，作者：Antigravity*
