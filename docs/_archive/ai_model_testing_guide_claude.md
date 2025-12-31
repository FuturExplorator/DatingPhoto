# AI模型测试方案指南

> **文档创建者**: Claude (AI Assistant)
> **创建日期**: 2025-12-30
> **最后更新**: 2025-12-30 (根据Code X反馈修订)
> **目标**: 提供免费/低成本AI模型测试方案
> **适用对象**: Dating Photo 项目MVP验证阶段

---

## ⚠️ 免责声明 (DISCLAIMER)

**价格与免费额度说明**:
- 本文档中的所有价格、免费额度、GPU配置等信息均基于**文档创建时的平台状态**
- 各平台可能随时调整定价策略、免费额度政策、GPU可用性
- **请务必以各平台官方页面显示的当前价格和政策为准**
- 建议测试前先查看平台定价页面，避免产生意外费用

**地区差异**:
- 部分平台的服务可用性、定价、速度可能因地区/账号类型而异
- 免费GPU的排队时间取决于当前负载，无法保证随时可用

**数据隐私与合规**:
- 上传真人照片到第三方平台前，请仔细阅读平台的隐私政策和数据处理条款
- 了解数据的存储位置、保留期限、删除方式
- 建议使用测试照片进行初期验证，避免直接上传敏感个人照片
- 商业使用前务必确认平台的服务条款是否允许

---

## 一、人脸一致性模型对比 (关键区别)

### 1.1 InstantID vs PhotoMaker vs IP-Adapter

**重要**: 这三者虽然都用于人脸一致性，但原理和适用场景不同：

| 模型 | 核心原理 | 输入要求 | 优点 | 缺点 | 推荐场景 |
|------|---------|---------|------|------|---------|
| **InstantID** | 人脸嵌入+ControlNet姿态控制 | 1张人脸图 | ⭐⭐⭐⭐⭐ 免训练、秒级、骨相还原高 | ⭐⭐⭐ SDXL底座有油画感 | **MVP首选** - 快速验证 |
| **PhotoMaker** | 层级特征投影 | 多张人脸图(推荐3-5张) | ⭐⭐⭐⭐ 风格迁移能力强、细节好 | ⭐⭐⭐ 需要多张图、稍慢 | 风格化场景 |
| **IP-Adapter** | 图像提示适配器 | 1-2张参考图 | ⭐⭐⭐⭐ 灵活、可控制程度高 | ⭐⭐⭐ 相似度略低 | 艺术化/风格化 |
| **LoRA训练** | 微调模型权重 | 5-10张图训练 | ⭐⭐⭐⭐⭐ 相似度最高、最稳定 | ⭐⭐ 需要训练时间(5-10分钟) | **高级版** - 最佳质量 |

**选择建议**:
- **MVP快速验证**: InstantID (SDXL底座)
- **追求极致相似**: Flux + LoRA训练
- **艺术风格化**: PhotoMaker 或 IP-Adapter

---

## 二、免费AI模型平台汇总

### 2.1 Hugging Face (推荐指数: ⭐⭐⭐⭐⭐)

**网址**: https://huggingface.co/

**免费额度** (以平台当前政策为准):
- **Inference API**: 每月免费30,000次调用 (可能随时调整)
- **Spaces**: 永久免费GPU (T4: 16GB VRAM, **有队列限制，可能需要等待**)
- **Model hosting**: 完全免费托管公开模型

#### 可用的关键模型:

| 模型 | 用途 | HF链接 | 推荐度 |
|------|------|--------|--------|
| **SDXL-Turbo** | 快速生成 (1-2秒) | stabilityai/sdxl-turbo | ⭐⭐⭐⭐⭐ |
| **SDXL-Base** | 标准画质 | stabilityai/stable-diffusion-xl-base-1.0 | ⭐⭐⭐⭐⭐ |
| **InstantID** | 人脸一致性 (免训练) | InstantID/InstantID | ⭐⭐⭐⭐⭐ |
| **PhotoMaker** | 风格化人像生成 | tencentarc/PhotoMaker | ⭐⭐⭐⭐ |
| **IP-Adapter** | 人脸/风格迁移 | tencentarc/IP-Adapter | ⭐⭐⭐⭐ |

---

### 2.2 Replicate (推荐指数: ⭐⭐⭐⭐⭐)

**网址**: https://replicate.com/

**免费额度** (以平台当前政策为准):
- 新用户可能有免费试用额度 (金额和形式可能随时调整)
- **请访问 https://replicate.com/pricing 查看最新价格**
- 按量付费模式，用多少付多少

**参考价格** (可能变化):
| 模型 | 参考成本 | 链接 | 推荐度 |
|------|---------|------|--------|
| **SDXL** | ~$0.0023/张 | replicate/stability-ai/sdxl | ⭐⭐⭐⭐⭐ |
| **Flux.1-pro** | ~$0.005/张 | black-forest-labs/flux-pro | ⭐⭐⭐⭐⭐ |
| **Flux-LoRA训练** | ~$0.20/训练 | replicate/nateraw/flux-lora-trainer | ⭐⭐⭐⭐ |

---

### 2.3 其他平台

| 平台 | 链接 | 特点 | 推荐度 |
|------|------|------|--------|
| **Fal.ai** | https://fal.ai/ | Flux支持好，可能有免费额度 | ⭐⭐⭐⭐ |
| **Pollinations** | https://pollinations.ai/ | 完全免费，无需注册 | ⭐⭐⭐ 快速测试 |
| **SiliconFlow** | https://siliconflow.cn/ | 国内可访问，支持Flux LoRA | ⭐⭐⭐⭐ |

---

## 三、5步验证流程 (Code X 推荐)

这是一个更稳健、更科学的验证流程，每一步都有明确的目标和评价标准。

### Step 1: Prompt 快速校准 (Pollinations)

**目标**: 验证prompt方向，确保氛围和构图正确

**平台**: https://pollinations.ai/ (完全免费，无需注册)

**测试方法**:
```
# 直接在浏览器访问，替换prompt内容:
https://image.pollinations.ai/prompt/A%20candid%20photo%20of%20a%20man%20smiling%20in%20a%20cafe%20natural%20lighting%20warm%20atmosphere

# 测试不同prompt组合:
1. 基础版: "A candid photo of a man smiling"
2. +场景: "A candid photo of a man smiling in a coffee shop"
3. +风格: "..., natural lighting, shot on iPhone"
4. +瑕疵: "..., film grain, imperfect skin texture"
```

**评价标准**:
- [ ] 整体氛围是否自然?
- [ ] 构图是否合理?
- [ ] 是否有明显的不合理元素?

**时间**: 10-15分钟

**记录**: 截图保存最好的2-3个prompt组合

---

### Step 2: 人脸一致性基线 (Hugging Face InstantID)

**目标**: 建立人脸相似度的基线标准

**平台**: https://huggingface.co/spaces/InstantID/InstantID

**固定条件**:
- 参考图: **同一张**清晰正面照
- 场景: **同一个**场景 (如: coffee shop)
- Prompt: **同一个**prompt
- 分辨率: 固定输出尺寸

**测试步骤**:
1. 上传一张测试用的正面照
2. 输入固定prompt: "A candid photo of a man in a coffee shop, natural lighting, genuine smile"
3. 生成3-5张图
4. 评价人脸一致性

**评价标准** (使用后文评分表):
| 维度 | 评分 (1-5) | 说明 |
|------|-----------|------|
| 身份一致性 | ?_? /5 | 是否一眼能认出是同一个人 |
| 骨相还原度 | ?_? /5 | 脸型、五官位置是否准确 |
| 表情自然度 | ?_? /5 | 表情是否僵硬 |

**合格标准**: 身份一致性 >= 4/5

**时间**: 20-30分钟

---

### Step 3: SDXL 质量对比 (Replicate)

**目标**: 评估SDXL底座的"真实感/皮肤质感"

**平台**: https://replicate.com/stability-ai/sdxl (需注册，有免费额度)

**对比设置**:
- 使用 **Step 2** 同样的参考图和prompt
- 固定参数: steps=25, guidance_scale=7.5
- 生成3张，取中间结果

**评价维度**:
| 维度 | 评分 (1-5) | 说明 |
|------|-----------|------|
| 皮肤质感 | ?_? /5 | 是否有"油画感"/"塑料感" |
| 光影自然度 | ?_? /5 | 光线是否真实 |
| 细节保留 | ?_? /5 | 皮肤纹理、毛孔等细节 |
| 整体真实感 | ?_? /5 | 是否像真照片 |

**问题点记录**:
- 是否有过度磨皮? [Y/N]
- 是否有油画感? [Y/N]
- 手部/背景是否正常? [Y/N]

**时间**: 20-30分钟

---

### Step 4: Flux 画质对比 (Replicate / Fal / SiliconFlow)

**目标**: 与SDXL同条件对照，评估Flux是否值得额外成本

**平台选择**:
- Replicate: https://replicate.com/black-forest-labs/flux-pro
- Fal.ai: https://fal.ai/
- SiliconFlow: https://siliconflow.cn/ (国内推荐)

**对比设置**:
- **完全相同的参考图**
- **完全相同的prompt**
- **相同的场景**

**对比维度** (SDXL vs Flux):
| 维度 | SDXL评分 | Flux评分 | 差异 |
|------|---------|---------|------|
| 皮肤质感 | /5 | /5 | +? |
| 人脸相似度 | /5 | /5 | +? |
| 光影真实度 | /5 | /5 | +? |
| 整体自然感 | /5 | /5 | +? |

**决策问题**:
1. Flux的改进是否明显到值得多花2-3倍成本? [Y/N]
2. 差异主要体现在哪些方面? ___________

**时间**: 30分钟

---

### Step 5: 小样本盲测评分 (最关键的一步)

**目标**: 获得真实用户的主观评价，这是最重要的验证

**测试方法**:

1. **准备测试材料**:
   - 生成6张图: 2张SDXL、2张Flux、1张真实照片(作为对照)
   - 所有图打乱顺序，不标注来源
   - 确保尺寸一致

2. **招募评委**:
   - 目标: 5-10名女性 (目标用户群体)
   - 可以是朋友、同事，或在相关社区发布

3. **评分表** (每张图独立评分):

```
照片编号: ____

请为这张照片打分 (1-5分):
[1=完全不符合, 2=不太符合, 3=一般, 4=比较符合, 5=非常符合]

□ 真实感 - 这张照片看起来像真实拍摄的照片吗?
□ 好感度 - 如果你在约会软件看到这张照片，你会产生好感吗?
□ 可信度 - 这张照片让你觉得这个人可信吗?
□ 亲和力 - 这张照片让你想和他聊天吗?

附加问题:
□ 这张照片是AI生成的吗? [是/否/不确定]
□ 这张照片的最大问题是什么? (可选)
```

4. **分析结果**:
   - 计算每个模型在各维度的平均分
   - 对比"AI生成检测准确率"
   - 找出得分最高和最低的图片及原因

**时间**: 1-2天 (招募和收集)

---

## 四、评分表模板

### 4.1 技术评分表 (客观维度)

| 图片编号 | 模型 | 身份一致性(1-5) | 皮肤质感(1-5) | 光影真实(1-5) | 整体自然(1-5) | 备注 |
|---------|------|---------------|-------------|-------------|-------------|------|
| 001 | SDXL | | | | | |
| 002 | SDXL | | | | | |
| 003 | Flux | | | | | |
| 004 | Flux | | | | | |

**评分标准**:
- **5分**: 优秀，无明显问题
- **4分**: 良好，有轻微瑕疵但不影响
- **3分**: 一般，有明显瑕疵但可接受
- **2分**: 较差，有严重问题
- **1分**: 不可用

### 4.2 主观评分表 (盲测用)

```
==================================================
          Dating Photo 照片评分表
==================================================

照片编号: _______

请为这张照片打分 (圈选1-5):

真实感:  1  2  3  4  5
好感度:  1  2  3  4  5
可信度:  1  2  3  4  5
亲和力:  1  2  3  4  5

你认为这张照片是:
[  ] AI生成的    [  ] 真实拍摄    [  ] 不确定

你会和这个人右滑(喜欢)吗?
[  ] 会    [  ] 不会    [  ] 不确定

开放问题 (可选):
这张照片给你什么感觉?
__________________________________________
__________________________________________

==================================================
```

---

## 五、记录规范

为了保证测试结果的可比性，请遵循以下记录规范：

### 5.1 统一测试条件

| 变量 | 固定值 | 说明 |
|------|--------|------|
| 参考图 | 同一张正面清晰照 | 避免人脸质量差异影响结果 |
| Prompt | 固定模板 | 只修改关键变量 |
| 分辨率 | 1024x1024 或 1024x768 | 统一输出尺寸 |
| 场景 | 固定3-5个 | cafe, outdoor, bookstore等 |
| 采样步数 | 25 (SDXL) / 20 (Flux) | 平衡质量和速度 |
| CFG Scale | 7.5 | 标准值 |

### 5.2 测试场景模板

```
场景1 - 咖啡馆:
"A candid photo of a man [expression] in a coffee shop,
working on a laptop, natural lighting, warm atmosphere,
shot on iPhone, authentic feel"

场景2 - 户外徒步:
"A candid photo of a man [expression] hiking outdoors,
natural lighting, scenic background, authentic lifestyle photo"

场景3 - 书店:
"A candid photo of a man [expression] browsing books,
cozy bookstore atmosphere, natural lighting, authentic feel"

[expression] 替换为: "smiling genuinely" / "thoughtful" / "laughing"
```

### 5.3 文件命名规范

```
格式: {模型}_{场景}_{编号}.jpg

示例:
SDXL_cafe_001.jpg
SDXL_cafe_002.jpg
Flux_cafe_001.jpg
Flux_cafe_002.jpg
```

---

## 六、隐私与合规风险说明

### 6.1 第三方平台风险

| 风险类型 | 说明 | 缓解措施 |
|---------|------|---------|
| **数据存储** | 上传的照片可能被平台服务器存储 | 使用测试照片；确认平台数据删除政策 |
| **数据使用** | 部分平台可能用数据改进模型 | 仔细阅读隐私政策；选择不保留数据的平台 |
| **跨境传输** | 数据可能传输到其他国家 | 确认服务器位置；符合当地法规 |
| **账号安全** | API token泄露可能导致费用 | 不要提交到公开仓库；定期轮换token |

### 6.2 用户授权提示 (重要!)

如果未来上线产品，必须在用户上传照片前明确告知：

```
⚠️ 数据处理提示

您的照片将被上传到第三方AI服务进行处理:
- 照片仅用于生成您的个性化图片
- 照片不会被用于其他目的
- 处理完成后照片将被删除 (或说明保留时间)
- 我们不会将您的照片分享给第三方

[ ] 我已阅读并同意上述条款
```

### 6.3 测试阶段建议

1. **使用自己的照片进行测试** - 避免使用他人照片
2. **使用测试照片进行初期探索** - 可以用公开人物照片或AI生成的虚拟人脸
3. **确认数据删除方式** - 了解如何手动删除上传的数据
4. **记录平台政策变化** - 定期查看平台的隐私政策更新

---

## 七、MVP推荐技术栈

### 方案A: 零训练快速启动 (MVP首选)

```
Hugging Face Spaces / Replicate API
└─ SDXL / SDXL-Turbo (快速生成)
└─ InstantID (人脸一致性，免训练)
└─ 成本: 免费额度或极低成本
└─ 速度: 5-10秒/张
└─ 质量: ⭐⭐⭐⭐
└─ 适用: 快速验证市场
```

### 方案B: 高质量慢速生成 (高级版)

```
Replicate / Fal.ai API
└─ Flux.1-pro (最佳画质)
└─ LoRA训练 (最佳人脸一致性)
└─ 成本: ~$0.10-0.20/用户 (含训练)
└─ 速度: 训练10分钟 + 生成10秒
└─ 质量: ⭐⭐⭐⭐⭐
└─ 适用: 付费高级版
```

### 方案C: 混合方案

```
免费版: SDXL + InstantID (即时生成)
付费版: Flux + LoRA (高级定制)
```

---

## 八、成本估算 (仅供参考，以平台为准)

### 单图生成成本对比:

| 平台/模型 | 参考单图成本 | 100张 | 1000张 | 备注 |
|----------|-------------|-------|--------|------|
| Pollinations | $0 | $0 | $0 | 完全免费，质量略逊 |
| HF Inference | $0 (有限额) | - | - | 超额后需付费 |
| SDXL (Replicate) | ~$0.002-0.003 | ~$0.25 | ~$2.50 | **请查看最新价格** |
| Flux-pro | ~$0.005 | ~$0.50 | ~$5.00 | **请查看最新价格** |
| Flux+LoRA训练 | ~$0.20/训练 | - | - | 训练成本，生成另计 |

**⚠️ 重要**: 以上价格为参考，实际成本请以各平台实时定价为准！

### 按用户收费场景 (假设):

假设每用户生成10张图:
- **免费版 (SDXL)**: ~$0.02-0.03/用户
- **付费版 (Flux+LoRA)**: ~$0.25/用户 (含训练)

---

## 九、代码模板

```python
# model_test.py - 模型对比测试脚本
# 需要: pip install replicate python-dotenv

import os
from dotenv import load_dotenv
import replicate

# 加载环境变量
load_dotenv()
REPLICATE_API_TOKEN = os.getenv("REPLICATE_API_TOKEN")

# 固定测试条件
TEST_PROMPT = "A candid photo of a man smiling in a coffee shop, natural lighting, warm atmosphere, genuine expression, shot on iPhone"
NEGATIVE_PROMPT = "sunglasses, blurry, ugly, deformed, bad anatomy, plastic skin, overly smooth"

def test_sdxl(face_image_path, output_path="output_sdxl.jpg"):
    """测试SDXL"""

    with open(face_image_path, "rb") as f:
        face_image = f.read()

    output = replicate.run(
        "stability-ai/sdxl:xxx",
        input={
            "image": face_image,
            "prompt": TEST_PROMPT,
            "negative_prompt": NEGATIVE_PROMPT,
            "num_inference_steps": 25,
            "guidance_scale": 7.5,
            "width": 1024,
            "height": 1024,
        }
    )

    with open(output_path, "wb") as f:
        f.write(output.read())

    print(f"✅ SDXL生成完成: {output_path}")

def test_flux(face_image_path, output_path="output_flux.jpg"):
    """测试Flux"""

    with open(face_image_path, "rb") as f:
        face_image = f.read()

    output = replicate.run(
        "black-forest-labs/flux-pro:xxx",
        input={
            "image": face_image,
            "prompt": TEST_PROMPT,
            "negative_prompt": NEGATIVE_PROMPT,
            "num_inference_steps": 20,
            "guidance_scale": 7.5,
            "width": 1024,
            "height": 1024,
        }
    )

    with open(output_path, "wb") as f:
        f.write(output.read())

    print(f"✅ Flux生成完成: {output_path}")

# 使用示例
if __name__ == "__main__":
    test_sdxl("my_photo.jpg")
    test_flux("my_photo.jpg")
```

---

## 十、下一步行动清单

```
准备阶段:
□ 注册Hugging Face账号
□ 注册Replicate账号 (获取免费额度)
□ 准备测试用照片 (正面清晰，自己或授权的照片)
□ 准备测试场景prompt列表

测试执行:
□ Step 1: Pollinations快速校准 (15分钟)
□ Step 2: HF InstantID人脸基线 (30分钟)
□ Step 3: SDXL质量测试 (30分钟)
□ Step 4: Flux质量对比 (30分钟)
□ Step 5: 盲测评分 (1-2天)

结果整理:
□ 填写技术评分表
□ 收集主观评分数据
□ 对比分析结果
□ 输出决策建议
```

---

## 十一、参考链接汇总

| 平台 | 链接 | 用途 |
|------|------|------|
| Hugging Face | https://huggingface.co/ | 模型托管 |
| HF Spaces | https://huggingface.co/spaces | 在线测试 |
| Replicate | https://replicate.com/ | API调用 |
| Replicate定价 | https://replicate.com/pricing | 查看最新价格 |
| Pollinations | https://pollinations.ai/ | 快速免费测试 |
| Fal.ai | https://fal.ai/ | Flux模型 |
| SiliconFlow | https://siliconflow.cn/ | 国内访问 |
| InstantID Space | https://huggingface.co/spaces/InstantID/InstantID | 人脸测试 |

---

## 十二、常见问题 FAQ

**Q: 价格会变化吗?**
A: **是的！** 本文档中的所有价格仅供参考，请以各平台最新定价为准。

**Q: Hugging Face免费GPU总是排队怎么办?**
A: 可以尝试不同时段访问，或使用Replicate的免费额度。

**Q: InstantID和LoRA训练怎么选?**
A: MVP用InstantID（免训练、快），追求质量用LoRA（需训练、慢）。

**Q: 测试用照片可以用别人的吗?**
A: **不推荐！** 请使用自己的照片或明确授权的照片，避免隐私问题。

**Q: 盲测一定要找女性吗?**
A: 建议至少包含目标用户群体（美国20-40岁女性）以获得最有价值的反馈。

**Q: 如果测试结果都不满意怎么办?**
A: 可能需要调整prompt，或考虑其他模型组合（如PhotoMaker、IP-Adapter）。

---

## 十三、决策矩阵

完成测试后，用此矩阵帮助决策：

| 评估维度 | 权重 | SDXL+InstantID | Flux+LoRA | Photomaker | 得分计算 |
|---------|------|---------------|----------|-----------|---------|
| 人脸相似度 | 30% | __ x 0.3 = | __ x 0.3 = | __ x 0.3 = | |
| 整体真实感 | 25% | __ x 0.25 = | __ x 0.25 = | __ x 0.25 = | |
| 生成速度 | 15% | __ x 0.15 = | __ x 0.15 = | __ x 0.15 = | |
| 成本可控性 | 15% | __ x 0.15 = | __ x 0.15 = | __ x 0.15 = | |
| 盲测好感度 | 15% | __ x 0.15 = | __ x 0.15 = | __ x 0.15 = | |
| **总分** | 100% | | | | |

选择得分最高的方案作为MVP技术栈。

---

*文档结束 - 下一步: 根据实际测试结果更新*

**变更记录**:
- 2025-12-30: 初始版本
- 2025-12-30: 根据Code X反馈更新 - 添加免责声明、5步验证流程、评分表、记录规范、隐私风险说明
