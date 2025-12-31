# AI 模型测试实操指南 (Hands-on Testing Guide)

> **Document Author**: Antigravity (Google DeepMind)
> **Created**: 2025-12-30
> **Purpose**: 逐步引导您完成 AI 照片生成模型的效果测试

---

## 📋 测试前准备

### 准备照片素材
请准备 **4-5 张您自己的照片**：

| 类型             | 要求                     | 用途          |
| ---------------- | ------------------------ | ------------- |
| ✅ 正面人脸       | 清晰、光线好、无墨镜     | 人脸特征提取  |
| ✅ 半身照         | 胸部以上，能看清五官     | 表情/气质参考 |
| ✅ 全身照         | 完整站姿，能看清身材比例 | 身体比例参考  |
| ✅ 侧脸照         | 45度或90度侧脸           | 多角度一致性  |
| ⭐ 可选：不同服装 | 2-3 套不同穿搭           | 风格多样性    |

> **💡 提示**：照片不需要好看，但必须清晰、完整展示身体各部位。

---

## 🧪 测试 1：InstantID 人脸一致性 (免费)

### 平台
**Hugging Face Spaces - InstantID**
- 🔗 链接：https://huggingface.co/spaces/InstantX/InstantID

### 操作步骤
1. 打开上述链接
2. 上传一张**正面清晰人脸照**
3. 在 Prompt 输入框填入以下内容：

```
A candid photo of a man sitting in a coffee shop reading a book, 
natural lighting, warm atmosphere, genuine smile, 
shot on iPhone 15, realistic skin texture, natural imperfections
```

4. 在 Negative Prompt 输入：

```
sunglasses, blurry, ugly, deformed, bad anatomy, bad hands, 
plastic skin, over-smooth, AI look, beauty filter, studio lighting
```

5. 点击生成，等待结果

### 评估标准
- [ ] **脸像不像？** (1-10 分)
- [ ] **表情自然吗？** (僵硬/自然/生动)
- [ ] **皮肤质感真实吗？** (塑料感/自然/有细节)
- [ ] **整体有 AI 感吗？** (明显/略有/看不出)

### 记录结果
```
平台: InstantID
人脸相似度: __/10
自然感: __/10
AI 感: 强/中/弱
备注: ________________
```

---

## 🧪 测试 2：Flux.1 画质测试 (免费额度)

### 平台
**Replicate - Flux Schnell**
- 🔗 链接：https://replicate.com/black-forest-labs/flux-schnell

### 操作步骤
1. 注册 Replicate 账号（新用户有 $5 免费额度）
2. 打开上述链接
3. 输入 Prompt：

```
A candid photo of a young Asian man hiking on a mountain trail, 
golden hour lighting, genuine smile, natural skin texture, 
wearing casual outdoor clothes, shot on iPhone, film grain, 
friend taking photo perspective
```

4. 生成并观察画质

### 评估标准
- [ ] **皮肤纹理** — 是否有毛孔、自然瑕疵？
- [ ] **光影效果** — 是否像真实照片？
- [ ] **整体真实感** — 能骗过约会 App 吗？

---

## 🧪 测试 3：Flux + PuLID 人脸迁移 (推荐)

### 平台
**Replicate - PuLID-FLUX**
- 🔗 链接：https://replicate.com/zsxkib/pulid-flux
- 备选：https://replicate.com/fofr/face-to-many

### 操作步骤
1. 上传您的人脸照片
2. 选择目标风格/场景
3. 输入 Prompt：

```
A candid photo of this man in a bookstore browsing books, 
natural window lighting, relaxed expression, authentic vibe, 
shot on iPhone, slight film grain, not posed
```

4. 调整 `id_weight` 参数（建议从 0.8 开始）

### 评估标准
- [ ] **人脸一致性** — 和原图像同一个人吗？
- [ ] **场景融合** — 人物和背景光影协调吗？
- [ ] **身体比例** — 是否扭曲？

---

## 🧪 测试 4：全身照比例测试 (关键！)

> **竞品教训**：Sway AI 最大差评就是身体比例扭曲

### 平台
使用上述任一平台，但这次：
- 上传**全身照**
- 生成**全身场景**

### Prompt 示例

```
Full body photo of this man walking his dog in a park, 
natural afternoon lighting, casual clothes, genuine expression, 
realistic body proportions, shot on iPhone, candid style
```

### 重点检查
- [ ] **身高比例** — 是否变高/变矮？
- [ ] **体型** — 是否变瘦/变壮？
- [ ] **手部** — 手指数量对吗？有畸形吗？
- [ ] **四肢比例** — 手臂/腿长度正常吗？

---

## 🧪 测试 5：场景多样性测试

### 目标
验证同一个人能否生成 10 个不同场景

### 场景清单
生成以下场景并逐一评估：

| #   | 场景             | Prompt 关键词             | 结果评分 |
| --- | ---------------- | ------------------------- | -------- |
| 1   | 咖啡馆看书       | coffee shop, reading      | __/10    |
| 2   | 户外徒步         | hiking trail, golden hour | __/10    |
| 3   | 遛狗             | walking dog in park       | __/10    |
| 4   | 做饭             | cooking in kitchen        | __/10    |
| 5   | 弹吉他           | playing guitar at home    | __/10    |
| 6   | 书店             | browsing in bookstore     | __/10    |
| 7   | 朋友视角聚餐     | dinner with friends, POV  | __/10    |
| 8   | 海边             | beach, casual walk        | __/10    |
| 9   | 健身房（自然光） | gym, natural lighting     | __/10    |
| 10  | 公园野餐         | picnic in park            | __/10    |

---

## 📊 测试结果汇总模板

完成所有测试后，填写以下表格：

```markdown
## 模型测试结果汇总

### 整体评估
- 测试日期: ____
- 测试平台: ____
- 使用照片数量: ____

### 人脸一致性 (1-10)
- InstantID: __
- PuLID-Flux: __
- 其他: __

### 真实感/自然度 (1-10)
- Flux Schnell: __
- Flux Pro: __
- SDXL: __

### 身体比例保真 (1-10)
- 全身照测试: __
- 手部正常率: __% (10张中有几张手正常)

### 场景多样性 (10个场景平均分)
- 平均分: __/10
- 最差场景: ____
- 最好场景: ____

### 结论
- [ ] 可以做产品 (质量足够)
- [ ] 需要更多优化 (哪些方面: ____)
- [ ] 暂时放弃 (技术不成熟)
```

---

## 🔗 备用测试平台

如果上述平台不可用，可以尝试：

| 平台         | 链接                      | 特点        |
| ------------ | ------------------------- | ----------- |
| SiliconFlow  | https://siliconflow.cn/   | 国内可访问  |
| Fal.ai       | https://fal.ai/           | Flux 支持好 |
| Pollinations | https://pollinations.ai/  | 完全免费    |
| ComfyUI 云端 | https://www.runcomfy.com/ | 最灵活      |

---

## ❓ 常见问题

**Q: 生成速度很慢怎么办？**
A: 免费平台队列可能较长，等待 1-5 分钟是正常的。

**Q: 人脸完全不像怎么办？**
A: 尝试调高 `id_weight` 或 `ip_adapter_scale` 参数。

**Q: 手部总是畸形怎么办？**
A: 这是当前 AI 的通病，可以：1) 避免手部特写场景；2) 后期 inpainting 修复。

**Q: 身体比例扭曲怎么办？**
A: 尝试使用 ControlNet (OpenPose) 来约束骨架。

---

**祝测试顺利！完成后请将结果反馈给我，我们一起决定下一步。**
