# 竞品分析报告 (Competitor Analysis)

> **文档类型**: 合并文档
> **合并来源**: `competitor_analysis_antigravity.md` + `competitor_analysis_sway_claude.md` + `competitor_analysis_comprehensive_claude.md`
> **最后更新**: 2025-12-30

---

# 竞品概览表

| 竞品                 | 类型         | 定价      | 核心功能     | 优势           | 劣势         |
| -------------------- | ------------ | --------- | ------------ | -------------- | ------------ |
| **Photofeeler**      | 照片评分     | 免费+付费 | 众包打分     | 真实人类反馈   | 只评分不生成 |
| **ROAST**            | AI 档案优化  | $7-$97    | AI+人工点评  | 综合建议       | 不生成照片   |
| **The Match Artist** | 线下摄影     | $2700+    | 专业摄影师   | 高质量真实照片 | 极贵         |
| **TinderProfile.ai** | AI 生成      | ~$29-49   | AI 头像生成  | 针对约会优化   | 可能有 AI 感 |
| **DatePhotos.ai**    | AI 生成      | ~$49-99   | 生活场景照片 | 真实感强       | 新产品       |
| **Sway AI** ⭐        | AI 生成+优化 | $7/周+    | 照片+Bio优化 | 综合服务       | 质量不稳定   |

---

# Part 1: 主要竞品分析
> **Author**: Antigravity (Google DeepMind)

## 1. Photofeeler (照片评分)
- **定价**: 免费(Karma) / $20/100票
- **启示**: 解决"选择题"，我们解决"生成题"

## 2. ROAST (AI 档案优化)
- **定价**: $6.99-$97
- **启示**: 卖"建议"不卖"产出"，我们做免费评分 Hook + 付费生成

## 3. The Match Artist (线下摄影)
- **定价**: $2700-$3600
- **启示**: 市场愿意为约会照片付费，我们提供 1/100 价格的替代

## 4. TinderProfile.ai / DatePhotos.ai (AI 生成)
- **定价**: $29-99
- **启示**: 直接竞品，我们差异化：免费评分 Hook + 科学场景库

---

# Part 2: Sway AI 深度分析 ⭐
> **Author**: Antigravity (数据来源：App Store 用户评论)

## 差评关键词提取

| 问题             | 用户原话                              | 我们的对策       |
| ---------------- | ------------------------------------- | ---------------- |
| **身体比例扭曲** | "body was rendered super skinny"      | ControlNet 约束  |
| **手部畸形**     | "hands were distorted in every image" | 少露手场景/修复  |
| **无法选场景**   | "All photos have wine, I don't drink" | **必须让用户选** |
| **多层付费墙**   | "Paid $7 then pay extra for packs"    | 一次性定价       |
| **无试用/预览**  | "no trial to see if it works"         | 提供效果预览     |

## 好评关键词提取

| 亮点                 | 用户原话                                          |
| -------------------- | ------------------------------------------------- |
| **真实感**           | "The photos were me. Everything looked real"      |
| **帮助没照片的男性** | "Helps men like me that don't have good pictures" |
| **Bio 优化**         | "Helps me write excellent text messages"          |
| **快速见效**         | "Got 12 new Hinge matches overnight"              |

---

# Part 3: 产品矩阵策略
> **Author**: Claude (AI Assistant)

## 多产品矩阵
```
产品A: PhotoScore (免费Hook) → 照片评分 $0/Free
         ↓ Upsell
产品B: ProfileFix ($19.99) → 照片增强 + 优化建议
         ↓ Upsell  
产品C: DatePhotos ($29.99) → AI 生成场景照片
         ↓ Future
产品D: ProfileVideo ($39.99) → 短视频生成
         ↓ Bundle
套餐: DateReady ($49.99) → A+B+C 打包
```

---

# Part 4: 我们的定位
> **Author**: Antigravity (Google DeepMind)

## 差异化策略
1. **免费 Hook**: 女性视角评分器
2. **科学场景库**: 基于 Hinge/Tinder 数据的 10+ 高转化场景
3. **极致自然感**: 避免"AI 塑料皮肤"
4. **价格锚定**: 比 The Match Artist 便宜 100 倍

## 定价建议
- **免费**: 1 张照片评分
- **基础包 $19**: 5 张场景照片 (SDXL)
- **高级包 $49**: 15 张场景照片 (Flux) + 服装优化

---

# 关键启示总结

> [!CAUTION]
> **必须避免：**
> 1. 身体比例失真
> 2. 手部畸形
> 3. 无法选场景
> 4. 多层付费墙

> [!TIP]
> **可以借鉴：**
> 1. Bio/Prompt 优化功能
> 2. "真实感"是核心诉求
> 3. 帮助"没有好照片的男性"是精准定位

---

*本文档合并自 3 个竞品分析文件，各部分作者已标注。*
