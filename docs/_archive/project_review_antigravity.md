# Dating Photo 项目全面评审与补充建议

> **Document Author**: Antigravity (Google DeepMind)
> **Created**: 2025-12-30
> **Purpose**: 整理当前项目文档、识别遗漏点，并提出进一步讨论方向

---

## 📁 当前文档清单 (Current Documentation)

| 文件名                              | 作者        | 内容摘要                                       |
| ----------------------------------- | ----------- | ---------------------------------------------- |
| `requirements_cn_antigravity.md`    | Antigravity | 产品 PRD：核心价值、用户痛点、MVP 功能定义     |
| `market_research_cn_antigravity.md` | Antigravity | 平台数据 (Tinder/Bumble/OkCupid)、用户痛点深挖 |
| `market_research_codex_cn.md`       | Codex       | 学术引用、轻修边界、Prompt 模板、实验矩阵设计  |
| `user_cases_db_cn_antigravity.md`   | Antigravity | 18 个 Reddit 用户真实案例与链接                |
| `scientific_research_claude.md`     | Claude      | 心理学理论（信号传递、恐怖谷）、各要素科学数据 |
| `ai_model_testing_guide_claude.md`  | Claude      | 免费 AI 平台汇总、成本估算、代码模板           |
| `experiment_plan_cn_antigravity.md` | Antigravity | Flux vs SDXL 实验设计、评判标准                |
| `task_cn.md`                        | Antigravity | 项目任务清单                                   |

---

## ✅ 已覆盖内容 (What We Have)

1.  **用户洞察 (User Insights)**: ✅ 完善
    - 18+ Reddit 案例，涵盖"没人帮拍"、"直男审美"、"颜值降级"三大痛点
    - 学术研究支撑（Willis & Todorov 2006, OkCupid 数据等）

2.  **市场数据 (Market Data)**: ✅ 完善
    - Tinder/Bumble/Hinge 官方统计
    - 匹配率差异量化 (男性 2% vs 女性 30%)
    - 各类照片对 Like 率的影响百分比

3.  **技术方案 (Tech Stack)**: ✅ 方向明确
    - 模型选项：Flux.1 + LoRA / SDXL + InstantID / Flux + PuLID
    - 平台：Replicate, Hugging Face, Fal.ai
    - 成本估算：SDXL ~$0.002/张, Flux ~$0.005/张

4.  **Prompt 工程 (Prompt Engineering)**: ✅ 有初步模板
    - Codex 提供了结构化 Prompt 模板
    - 场景/表情/风格三维度变量设计

---

## ❓ 待补充/讨论事项 (Gaps & Open Questions)

### 1. 商业模式 & 定价 (Business Model)
**当前状态**: 未定义
**需要讨论**:
- 免费版 vs 付费版边界？（如：免费 3 张 SDXL / 付费 Flux 高级版）
- 订阅制 vs 按次付费？
- 是否有"AI 形象顾问"增值服务？

### 2. 竞品分析 (Competitor Analysis)
**当前状态**: 未进行
**需要调研**:
- **Photofeeler**: 照片评分服务
- **ROAST**: AI 约会档案优化
- **Remini / FaceApp**: 照片增强工具
- **The Match Artist**: 专业约会摄影师服务
- 他们的定价、用户评价、差异化？

### 3. 用户流程细化 (User Flow)
**当前状态**: 粗略描述
**需要明确**:
- 用户上传几张图？最少/最多限制？
- 生成结果如何呈现？（对比视图、批量下载、社交分享？）
- 是否需要用户反馈机制（"这张像不像我"）？

### 4. 法律与合规 (Legal & Compliance)
**当前状态**: 未涉及
**需要考虑**:
- 用户照片存储与隐私政策 (GDPR/CCPA)
- AI 生成图片的版权归属？
- 防止滥用（如生成他人照片）的身份验证？

### 5. 目标市场地理定位 (Target Market)
**当前状态**: 隐含为美国市场
**需要明确**:
- 先做哪个市场？（英语国家 / 中国 / 全球？）
- 不同市场的审美差异？（如：亚洲市场可能更偏好"干净感"）

### 6. MVP 范围确认 (MVP Scope)
**当前状态**: 功能列表存在，但未划分优先级
**建议明确**:
- **P0 (必做)**: 上传 → 选场景 → 生成 → 下载
- **P1 (第二轮)**: 用户账号、历史记录
- **P2 (后续)**: AI 形象顾问、专业照扩展

---

## 💡 我的补充建议

### A. 增加"女性视角评分器"作为差异化功能
**理由**: 根据调研，男性最大的痛点是"不知道自己选的照片好不好"。如果我们能提供"AI 女性视角评分"（而不是只生成照片），这会是一个极强的 Hook。
**实现**: 可以用 LLM（如 GPT-4V）对用户现有照片进行打分 + 建议。

### B. "Social Proof Bot"场景设计
**想法**: 生成一张"对面视角"照片——用户正在和"朋友"吃饭聊天，前景有两杯咖啡。这暗示用户有社交生活，但不需要真的出现另一个人。
**技术**: 可以用 ControlNet 约束构图 + 前景模糊。

### C. 分阶段验证策略
**建议**:
1.  **Phase 1 (当前)**: 模型效果测试 → 出《模型选型报告》
2.  **Phase 2**: 做一个极简 Demo（无账号系统），找 10 个目标用户测试
3.  **Phase 3**: 根据反馈决定是否正式开发

---

## 📋 下一步行动建议

1.  [ ] **竞品快速扫描**: 花 1 小时看 Photofeeler / ROAST / The Match Artist
2.  [ ] **商业模式讨论**: 确定付费模式
3.  [ ] **开始模型实验**: 按 `experiment_plan_cn_antigravity.md` 执行
4.  [ ] **法律合规初步咨询**: 至少明确隐私政策框架

---

*以上为项目全面评审，供进一步讨论。*
