# 模型实验与技术选型方案 (Model Experimentation Plan)

## 🎯 实验目标
在正式开发 Web 应用之前，我们需要通过**小规模实验**来确定最佳的 AI 技术栈。核心是要在**"人脸相似度"**和**"照片自然感"**之间找到最佳平衡点。

> **竞品教训 (来自 Sway AI)**：身体比例扭曲、手部畸形是用户差评的主要原因，必须重点测试。

## 🧪 待测试的模型组合
我们需要对比以下几种主流方案的效果：

### 方案 A: Flux.1 + LoRA (当前最强画质)
*   **原理**: 使用最新的 Flux.1 模型，配合为用户单独训练的 LoRA（小模型）。
*   **优点**: 真实感极强（Skin texture 皮肤纹理最真实），目前公认"最不像 AI"的模型。
*   **缺点**: 需要为每个用户训练模型（耗时 5-10分钟），成本较高。
*   **测试重点**: 只需要 3-5 张图能否训练出好用的 LoRA？

### 方案 B: SDXL + InstantID (无需训练，速度快)
*   **原理**: 使用 SDXL 模型配合 InstantID 插件，通过一张图提取人脸特征进行迁移。
*   **优点**: **无需训练**，即插即用，速度快（秒级）。人脸骨相还原度非常高。
*   **缺点**: SDXL 的画质略逊于 Flux，容易有一点点"油画感"或"磨皮感"。
*   **测试重点**: 能否通过 Prompt（提示词）和 lora 降低 SDXL 的"塑料感"？

### 方案 C: Flux.1 + PuLID (新出的免训练方案)
*   **原理**: 类似 InstantID，但用于 Flux 模型。
*   **优点**: 结合了 Flux 的高画质和 InstantID 的免训练便捷。
*   **缺点**: 技术比较新，可能稳定性不如 InstantID。

## 📝 实验步骤 (Experiment Flows)

### 实验 1：人脸一致性测试 (Identity Consistency)
*   **输入**: 同一张用户自拍照。
*   **场景**: "A man sitting in a starbucks coding on a laptop, candid photo" (星巴克写代码)。
*   **对比**: 
    1. Flux + LoRA
    2. SDXL + InstantID
*   **评判标准**: 脸是不是同一个人？表情是否生硬？

### 实验 2：自然感/胶片感测试 (Realism & Vibe)
*   **提示词优化**: 测试增加以下关键词是否能去掉"AI味"：
    *   `shot on iPhone 15`
    *   `film grain`, `imperfect skin`
    *   `motion blur` (动态模糊)
    *   `bad lighting` (不完美光照)

### 实验 3：身体比例与手部测试 ⭐ (竞品教训)
> **来源**: Sway AI 差评 — "body was rendered super skinny", "hands were distorted"

*   **输入**: 用户全身照。
*   **场景**: 全身站立场景（如户外徒步、咖啡馆站姿）。
*   **评判标准**:
    - [ ] 身高比例是否真实？
    - [ ] 体型是否与原图一致（没有变瘦/变壮）？
    - [ ] 手部是否畸形（手指数量、姿态）？
    - [ ] 四肢比例是否正常？
*   **技术方案**: 使用 ControlNet (OpenPose) 约束骨架比例。

### 实验 4：场景多样性测试 (Scene Variety)
> **来源**: Sway AI 差评 — "they don't let you chose where to make the photo"

*   **目标**: 验证同一用户能生成 10+ 不同场景。
*   **场景列表**:
    1. 咖啡馆看书
    2. 户外徒步
    3. 遛狗
    4. 做饭
    5. 弹吉他
    6. 书店
    7. 朋友视角聚餐
    8. 海边
    9. 健身房（自然光，非镜面自拍）
    10. 公园野餐

### 实验 5：女性视角盲测 (Subjective Test)
*   生成一组照片，混入 1 张真实照片。
*   找女性朋友或在相关社区发帖询问："哪张看起来最像真的男朋友？"

## 🛠️ 推荐测试工具
为了快速验证，建议不写代码，直接使用以下云端工作流（ComfyUI）进行测试：
1.  **Replicate Playground**: 快速测试 Flux 和 SDXL 原生效果。
2.  **SiliconFlow (硅基流动)**: 国内访问快，支持 Flux LoRA 在线训练测试。
3.  **ComfyUI (本地或云端)**: 最灵活，可以把 InstantID 和各种插件连起来测。

## 📊 决策输出
实验结束后，我们需要产出一份**《模型选型报告》**，决定：
1.  是用 Flux 还是 SDXL？
2.  是做"即时生成"（InstantID）还是"等待10分钟的高级生成"（LoRA）？
3.  **新增**: 是否需要 ControlNet 来约束身体比例？
4.  **新增**: 手部问题是否需要专门的后处理/修复？


---
> **Document Author**: Antigravity (Google DeepMind)
> **Last Updated**: 2025-12-30
