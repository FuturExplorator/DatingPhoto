# 项目任务清单 (Dating Photo Project)

> **Document Author**: Antigravity (Google DeepMind)
> **Last Updated**: 2025-12-30

---

## ✅ Phase 0: 调研与规划 (Research & Planning) — 已完成

- [x] 产品需求文档 (`docs/requirements_cn_antigravity.md`)
- [x] 市场调研 (`docs/market_research_cn_antigravity.md`, `market_research_codex_cn.md`)
- [x] 用户案例库 (`docs/user_cases_db_cn_antigravity.md`)
- [x] 心理学研究 (`docs/scientific_research_claude.md`)
- [x] 竞品分析 (`docs/competitor_analysis_antigravity.md`) ⭐ NEW
- [x] 模型测试指南 (`docs/ai_model_testing_guide_claude.md`)

---

## 🔄 Phase 1: 模型效果验证 (Model Validation) — 进行中

**目标**: 验证 AI 是否能根据 4-5 张低质量照片生成 10+ 自然场景照

### 核心实验
- [ ] **实验 1**: SDXL + InstantID 人脸一致性测试
- [ ] **实验 2**: Flux.1 + LoRA 皮肤质感测试
- [ ] **实验 3**: Prompt 优化 (自然感/胶片感)
- [ ] **实验 4**: 场景包测试 (咖啡馆/户外/宠物/做饭)

### 输入规范
- 用户上传 **4-5 张照片**（最低要求）
  - 1 张：正面清晰人脸
  - 1 张：半身照
  - 1 张：全身照
  - 1-2 张：侧脸/其他角度
- 照片不需要好看，但需要 **完整展示身体各部位**

### 输出目标
- 生成 **10-15 张** 约会场景照片
- 场景包含：微笑正脸、侧脸、宠物互动、咖啡馆、户外、做饭
- 可优化：服装搭配、发型调整

### 决策输出
- [ ] 《模型选型报告》: Flux vs SDXL / InstantID vs LoRA

---

## 📋 Phase 2: 极简 Demo (MVP Demo)

**目标**: 快速搭建可测试的原型

- [ ] 初始化 Next.js 项目
- [ ] 实现"女性视角评分器"(免费 Hook)
  - 上传 1 张照片 → AI 评分 + 建议
- [ ] 实现"场景照片生成"(付费功能)
  - 上传 4-5 张 → 生成 10+ 场景照片
- [ ] 简单结果展示页面（无账号系统）

---

## 🧪 Phase 3: 用户验证 (User Validation)

**目标**: 验证真实用户需求

- [ ] 在 Reddit (r/Tinder, r/OnlineDating) 发帖征集测试用户
- [ ] 收集 10+ 目标用户反馈
- [ ] 记录用户对生成结果的满意度
- [ ] 决策：是否正式开发

---

## 🚀 Phase 4: 正式开发 (Full Development)

*待 Phase 3 验证通过后启动*

- [ ] 用户账号系统
- [ ] 支付集成 (Stripe)
- [ ] 场景选择 UI
- [ ] 照片管理与下载

---

## 📌 关键决策记录

| 决策项    | 结论                                  | 日期       |
| --------- | ------------------------------------- | ---------- |
| 商业模式  | 按次付费 (Pay-per-use)                | 2025-12-30 |
| 免费 Hook | 女性视角评分器                        | 2025-12-30 |
| 上传要求  | 4-5 张照片 (脸/半身/全身)             | 2025-12-30 |
| 目标市场  | 美国 (英语国家)                       | 2025-12-30 |
| 验证策略  | 分阶段：模型测试 → Demo → Reddit 验证 | 2025-12-30 |
