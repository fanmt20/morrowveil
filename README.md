<p align="center"><img src="public/favicon.svg" width="64" alt="Morrowveil logo"></p>

# Morrowveil

**面向占卜新手及轻度爱好者的多文化互动占卜平台。**

A beginner-friendly space for self-discovery, meaningful connections, and everyday inspiration through interactive divination rituals.

**[Live Demo · 在线体验](https://fanmt20.github.io/morrowveil/) · [GitHub仓库](https://github.com/fanmt20/morrowveil)**

V1.3.0 已发布并完成公网核心功能验收。正式提交材料见 [Morrowveil_Final_Submission](Morrowveil_Final_Submission/Submission_Readme.md)。

[两页产品说明 PDF](submission/Morrowveil_Product_Brief.pdf) · [竞品研究](docs/public/Competitive_Research.md) · [两个真实迭代](docs/public/Product_Iteration.md) · [测试与发布状态](docs/public/VALIDATION.md)

![实际产品首页](docs/public/screenshots/home.png)

## 从三种需求开始

| 需求 | 体验 |
|---|---|
| 自我探索 | 自我塔罗、梦境象征与情绪反思 |
| 关系探索 | 情感塔罗、双人关系与沟通提示 |
| 日常指引 | 每日塔罗、虚拟咖啡、御神签 |

目标为对占卜感兴趣但缺少专业知识的年轻人；18–30岁欧美及日韩是产品假设，尚未获真人研究验证。

## 五种仪式与四个Tab

- **Tarot**：问题、单/三牌、洗牌选牌、独立牌义与综合反思。
- **Connection**：双方生日对应的简化太阳星座与生命路径数，启发关系沟通。
- **Dream Oracle**：梦境象征与全部已选情绪，日记文字可选。
- **Coffee Reading**：倒入、旋转、翻转、观察象征，无需真实咖啡或照片。
- **Omikuji**：愿望、摇签、每日签文与可选数字御守。

Today推荐；Explore探索与The Ritual Guide；Journal保存回看；Me管理语言、御守、FAQ、反馈和本地数据。EN / 日本語 / 한국어贯穿五种介绍、实际操作和报告。

首次进入有独立文化介绍和图文步骤；顶部可以Start或Learn how it works，底部开始入口保留。熟悉用户可直达。Guide弹窗与切换语言保留进行中选择。新增5主视觉+17步骤图，见[素材登记与使用依据](docs/public/ASSET_RIGHTS.md)。

![咖啡图文介绍](docs/public/screenshots/coffee-desktop.png)

## 两个来自实际反馈的迭代

1. 塔罗选牌后找不到报告：把隐藏的再次点击翻牌改为明确选择、进度与Reveal；测试跟随真实单击行为。
2. 新手不知道产品为谁服务、怎么使用：明确定位，补五介绍、22图与操作帮助；发布前进一步强化顶部双入口。

完整前后截图与边界见[迭代说明](docs/public/Product_Iteration.md)。

## 研究与AI使用

研究覆盖8款公开资料，其中7款共80条Apple公开评价。便利样本、AI辅助逐条编码，无人口代表性，不是Morrowveil真人数据。公开[匿名摘要表](docs/public/Public_Reviews.csv)删除原文、评价ID和私人身份字段；[来源与方法](docs/public/SOURCE_REGISTER.md)可核查。

用户决定定位、范围与体验方向，指出真实问题；ChatGPT/Codex辅助讨论、研究编码、实现、翻译、原创图像和测试。见[AI使用与边界](docs/public/AI_AND_LIMITATIONS.md)。

**本产品为占卜娱乐与个人反思体验，运行时使用本地规则，不进行真正的AI预测、心理诊断或专业星盘计算。**

梦境自由文仅记录，不做运行时AI分析。数据仅在当前浏览器，未完仪式刷新重启；无服务端客服或跨设备同步。日韩母语审校、真人任务和真机检查待完成。[真人任务空表](docs/public/HUMAN_TEST_TEMPLATE.md)不代表已有参与者。[演示脚本](docs/public/DEMO_SCRIPT.md)已备，尚无真实录屏。

## 本地运行与验证

Node.js 22，npm ci后启动：

```sh
npm ci
npm run dev
```

打开http://127.0.0.1:5173/morrowveil/。GitHub Pages子路径固定为/morrowveil/。

```sh
npm test
npm run build
npm run preview
```

另开终端，测试生产预览（PowerShell）：

```powershell
$env:TEST_URL='http://127.0.0.1:4173/morrowveil/'
npm run test:e2e
npm run test:extra
node tests/v13-guides.mjs
node tests/v12-regression.mjs
```

Windows默认使用已安装Chrome；其他系统使用Playwright Chromium，可先npx playwright install chromium；也可通过CHROME_PATH指定浏览器。测试会在独立配置中使用虚构数据。CI使用Node22执行npm ci、单元测试与生产构建，再通过GitHub Actions发布dist。
