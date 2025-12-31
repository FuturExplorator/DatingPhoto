
# AI 摄影师实战手册 (Model Training & Prompting Guide)
> **文档类型**: 实操手册 (Copy-Paste Ready)
> **最后更新**: 2025-12-31
> **核心目标**: 解决"贴脸感"与"身体变形"，产出可商用的约会照片。

---

# Part 1: Flux LoRA 训练保姆级教程

我们放弃 InstantID 的"贴图"模式，改用 LoRA (Low-Rank Adaptation) 让 AI "学会"您的长相。

### 1. 准备素材 (12-15张)
找一个光线好、没遮挡的文件夹，放入：
- **3张 大头照** (类似证件照，清晰五官)
- **5张 半身照** (胸部以上，不同衣服)
- **3张 全身照** (站立，展示真实身材比例)
- **2-3张 侧脸/生活照** (不同角度)
> ⚠️ **注意**: 不要戴墨镜，不要手遮脸，画质越清越好。

### 2. 开始训练 (Replicate)
- **工具入口**: [ostris/flux-dev-lora-trainer](https://replicate.com/ostris/flux-dev-lora-trainer)
- **登录**: 使用 GitHub 账号登录。
- **上传**: 将照片打包 zip 上传到 `input_images`。

### 3. "黄金参数"设置 (直接照抄)
| 参数名            | 设置值   | 说明                       |
| :---------------- | :------- | :------------------------- |
| **trigger_word**  | `TOK`    | 这是您的"唤醒词"，必须填！ |
| **steps**         | `1000`   | 步数，1000 步通常效果最好  |
| **learning_rate** | `0.0004` | 默认即可，不用改           |
| **batch_size**    | `1`      | 默认即可                   |
| **resolution**    | `1024`   | 默认即可                   |

- **点击 "Create Training"**
- **等待**: 大约 10-20 分钟，花费约 $0.5 - $1.0。
- **完成**: 训练结束后，您会得到一个 `.safetensors`文件或一个模型链接。

---

# Part 2: 黄金 Prompt 模版库 (复制即用)
> **核心逻辑**: **物理锁死 (Module A)** + **场景描述 (Module B)** + **摄影质感 (Module C)**

## 2.1 基础物理特征模块 (每次必填!)
**请根据您的真实情况修改一次，以后永久使用：**
```text
[Module A]:
TOK, a [30]-year-old East Asian male, 178cm tall, athletic lean build, broad shoulders, short black hair, clean shaven. Wearing modern fitted casual clothes.
```
> 💡 **原理**: `TOK` 唤醒脸部，`178cm tall...` 唤醒正确的骨架。

---

## 2.2 核心场景：咖啡馆 (Cafe Date)
**用途**: Tinder 首图，展示松弛感。
```text
[Module A 填这里],
sitting at a window seat in a cozy artisan coffee shop, holding a white ceramic coffee cup with both hands, looking out the window with a gentle smile, soft natural sunlight hitting the face from the side,
[Style]: shot on analog film, Kodak Portra 400, shallow depth of field, bokeh background of coffee machine and plants, high resolution, realistic skin texture.
```

## 2.3 核心场景：户外徒步 (Hiking/Active)
**用途**: 展示阳光、运动、健康生活。
```text
[Module A 填这里],
standing on a mountain trail with pine trees in the background, wearing a grey athletic t-shirt and small backpack, wiping sweat from forehead, candid laughing expression, golden hour sunlight,
[Style]: realistic outdoor photography, shot on Canon R5, 85mm lens, sharp focus on eyes, detailed sweat droplets, vibrant green colors, cinematic lighting.
```

## 2.4 核心场景：带狗散步 (With Dog)
**用途**: 展示亲和力、责任感 (吸睛神器)。
```text
[Module A 填这里],
crouching down in a city park playing with a golden retriever dog, genuine happy expression, making eye contact with the dog, wearing a white linen shirt and khaki shorts,
[Style]: lifestyle photography, dynamic angle, motion blur on dog's tail, soft afternoon light, emotional connection, heartwarming atmosphere.
```

## 2.5 核心场景：书店/阅读 (Intellectual)
**用途**: 展示内涵、安静的一面。
```text
[Module A 填这里],
standing between tall bookshelves in a vintage library, reading a hardcover book, focused and intelligent look, wearing a navy blue texture sweater, glasses (optional),
[Style]: indoor ambient lighting, warm tones, silent atmosphere, detailed texture of book pages and clothing, 50mm lens.
```

---

# Part 3: 负向提示词 (Negative Prompt)
**防止变形的"护身符"，每次生成都填上：**
```text
cartoon, 3d render, illustration, anime, b&w, low quality, blurry, distorted face, mutated hands, extra fingers, missing limbs, floating limbs, disconnected head, ugly, gross, plastic skin, heavy makeup, lipstick, feminine features (如果不需要).
```

---

# Part 4: 实验记录表 (请反馈此表)
测试完 LoRA 后，请告诉我：

1.  **脸部相似度 (1-10)**: ____ (如果不像，可能是步数太少或照片没选好)
2.  **身体协调性 (1-10)**: ____ (如果头大身小，可能是 Module A 没写对)
3.  **最喜欢的场景**: ____ (哪个场景最自然？)

---

# Part 5: 评分后验校准方案 (无真实数据起步)
> **目的**: 在没有“匹配/聊天”真实数据时，先用代理数据校准评分权重。
> **原则**: 先代理 → 再行为 → 最终结果；每次只调整少量权重。

## 5.1 数据分层 (从易到难)
- **代理数据**: 众包评分 / 内测评审 / 小样本问卷
  - 建议规模: 每张照片 **3-5 人评分**，累计 **50-200 人次**
- **行为数据**: 首图选择、停留时长、分享意愿
  - 建议规模: **50+ 次**首图选择记录
- **结果数据**: 匹配数、回复率、线下见面满意度
  - 建议规模: **2-4 周**连续数据

## 5.2 代理评分标尺 (统一口径)
评分维度建议用 1-5 分制：
- **亲和力**: 1=不想接近，5=非常友好
- **可信度**: 1=不可信，5=很可靠
- **吸引力**: 1=明显不吸引，5=很吸引
> 提示语务必固定，避免不同批次评分口径漂移。

## 5.3 MVP 最小闭环 (建议 2 周一个周期)
- 每张照片收集 **3-5 个匿名评分** (亲和/可信/吸引)
- 每个用户做 **1-2 次首图 A/B 选择**
- 记录 **场景标签/是否 AI 生成/基础质量分**
- 建议建立一个简单表格：`photo_id / user_id / 场景 / 是否AI / 3个评分 / 首图选择 / 备注`

## 5.4 轻量校准规则 (保守调整)
- 维度分与代理标签 **相关性 < 0.2** → 权重 × **0.8**
- 维度分与代理标签 **显著正相关** → 权重 × **1.1**
- 任何维度权重单次调整 **不超过 ±20%**
- 每 2 周更新一次，并记录“权重变更日志”

## 5.5 质量控制 (避免数据污染)
- 去除明显乱填评分 (如同一人全部打 5 分)
- 同一照片评分离散度过大 → 标记为“争议样本”
- 代理评分只用于 **校准方向**，不可直接对外宣称

## 5.6 输出物
- **权重变更日志** (记录原因、版本、影响范围)
- **更新后的解释文案样例**
- **下一轮待验证假设清单**
