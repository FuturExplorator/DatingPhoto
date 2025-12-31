# 约会照片项目调研与实验设计（Codex版）

> **文档创建者**: Codex (AI Assistant)
> **创建日期**: 2025-12-30
> **研究范围**: 海外市场（以美国公开数据为主）、约会照片与第一印象
> **方法说明**: 公开可访问文献 + 平台公开数据 + 产品推导
> **标记说明**: [S] 来源可引用证据 | [C] Codex 归纳/建议 | [H] 待验证假设
> **署名说明**: 本文中所有 [C]/[H] 内容为 Codex 的二次整理与推导，不代表外部研究结论

---

## 1. 关键结论（含证据标记）

- [S] 面孔印象在 100ms 内即可形成，且与无限时间判断高度一致 → 首图清晰、正脸与眼神不可妥协。  
  (Willis & Todorov, 2006)
- [S] 幸福/微笑强度上升会提高可信度评价 → 男性照片应优先“温暖、可信”而非“冷酷”。  
  (Galinsky et al., 2020)
- [S] 在线约会档案的“媒体丰富度”提升积极特质评价与约会意向。  
  (Dai & Xia, 2025)
- [S] “美化自拍”在女性档案上显著提高评价，但在男性档案上未改变评价 → 男性应避免过度美化，仅做轻修。  
  (Dai & Xia, 2025)
- [S] 美国 2021 年首次结婚中位年龄：男性 30.4、女性 28.6 → 20–40 的核心用户设定合理。  
  (Julian, 2022)
- [S] 宠物在择偶判断中是重要线索，女性更可能因“对方有宠物”而被吸引；宠物照片常被视作加分。  
  (Gray et al., 2015)
- [S] 平台数据显示：女性更常微笑，且某些“直接凝视+轻微调情”的表情表现更好（老数据，需谨慎）。  
  (OkCupid, 2010)

## 2. 轻修边界（Light Retouch Boundary）

**目标**: 提升精神状态与光线观感，但不改变身份与质感。

### 2.1 允许的轻修（[C]）
- 均匀肤色、轻度提亮暗部、轻微降噪  
- 修复**临时性**瑕疵（痘痘、黑眼圈）但保留毛孔与皮肤纹理  
- 轻微牙齿提亮、眼神提亮（非“美瞳”效果）  
- 合理保留胶片颗粒/轻微动态模糊以维持真实感  

### 2.2 禁止的处理（[C]）
- 改变五官比例、脸型、下颌线、鼻梁  
- 过度磨皮、塑料感、AI 过锐  
- 明显漂白肤色、过度美颜滤镜  
- 夸张瘦脸/增肌/拉长身材比例  
- 过分虚化背景导致“影楼感”  

## 3. 提示词模板（用于模型测试）

### 3.1 统一结构（[C]）
```
[主体] + [场景] + [动作] + [表情] + [光线] + [拍摄设备/视角] + [质感] + [负面排除]
```

### 3.2 正向模板（通用）
```
A candid photo of a [age]-year-old [gender] with [ethnicity] features,
[scene], [activity], [expression], natural skin texture, subtle imperfections,
soft natural light, shot on iPhone, realistic colors, slight film grain,
friend/partner perspective, not posed
```

### 3.3 负向模板
```
plastic skin, over-smooth, AI look, overly sharp, beauty filter, heavy makeup,
exaggerated jawline, perfect symmetry, studio lighting, glamour portrait,
fish-eye, distorted face, sunglasses, helmet, watermark, text
```

### 3.4 变量位清单（用于实验控制）
- [scene]: cafe / bookstore / cooking at home / walking dog / hiking trail / live music  
- [activity]: reading / typing / cooking / walking / playing guitar  
- [expression]: warm smile / soft smile / candid laugh / calm neutral  
- [lighting]: golden hour / window light / overcast daylight  
- [camera/angle]: iPhone 15 / slight off-center / eye-level  
- [style]: candid / documentary / snapshot  

## 4. 场景包/表情包/风格包实验举证

### 4.1 场景包（Scenario Pack）[C]
- **日常社交**: cafe, bookstore, casual dinner → 传递“可社交、好相处”  
- **户外自然**: park walk, hiking trail → 传递“健康、稳定”  
- **居家与兴趣**: cooking, playing instrument → 传递“照顾能力与深度”  
- **轻社交证明**: 对面视角、桌上两杯饮料 → 传递“有朋友与社交生活”  

### 4.2 表情包（Expression Pack）[C]
- **温暖微笑**: 嘴角上扬、眼睛略眯  
- **轻笑+侧视**: 放松但不刻意  
- **自然大笑**: 只占 1 张，避免过度表演  
- **专注中性**: 工作/阅读场景使用  
- **禁用**: 冷脸、皱眉、攻击性凝视  

### 4.3 风格包（Style Pack）[C]
- **手机抓拍**: 轻颗粒、轻噪点  
- **胶片感**: 轻微暖色、对比度适中  
- **自然光**: 避免硬光与影楼光  
- **轻微动态模糊**: 增强“现场感”  

### 4.4 实验矩阵（最小验证集）
- 固定同一主体与服装  
- 每个场景选 1 张“温暖微笑” + 1 张“自然中性”  
- 风格仅改 1 个变量（如颗粒/色温）  
- 每组输出 6–9 张，对比“可信度/自然感/约会意向”评分  

## 5. 可引用清单（外部来源）

1. Julian, C. A. (2022). *Median Age at First Marriage, 2021*. National Center for Family & Marriage Research, BGSU.  
   https://www.bgsu.edu/content/dam/BGSU/college-of-arts-and-sciences/NCFMR/documents/FP/julian-median-age-first-marriage-2021-fp-22-15.pdf

2. Willis, J., & Todorov, A. (2006). *First Impressions: Making Up Your Mind After a 100‑Ms Exposure to a Face*. Psychological Science.  
   https://cpb-us-w2.wpmucdn.com/voices.uchicago.edu/dist/f/3051/files/2021/02/WillisTodorov_PS2006.pdf

3. Galinsky, D. F., Erol, E., Atanasova, K., Bohus, M., Krause-Utz, A., & Lis, S. (2020). *Do I trust you when you smile? Effects of sex and emotional expression on facial trustworthiness appraisal*. PLOS ONE, 15(12): e0243230.  
   https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0243230&type=printable

4. Dai, M., & Xia, S. (2025). *The impacts of media richness, blurriness, and beautification of online dating profile visual elements on dating outcomes*. Frontiers in Communication.  
   https://public-pages-files-2025.frontiersin.org/journals/communication/articles/10.3389/fcomm.2025.1572179/pdf

5. Gray, P. B., Volsche, S. L., Garcia, J. R., & Fisher, H. E. (2015). *The Roles of Pet Dogs and Cats in Human Courtship and Dating*.  
   https://gwern.net/doc/dog/2015-gray.pdf

6. OkCupid. (2010). *The 4 Big Myths of Profile Pictures* (OkTrends).  
   https://web.archive.org/web/20100812053342/http://blog.okcupid.com/index.php/the-4-big-myths-of-profile-pictures/
