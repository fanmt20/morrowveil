# V1.3 发布与验收

真实在线体验：[Morrowveil](https://fanmt20.github.io/morrowveil/)。源码：[fanmt20/morrowveil](https://github.com/fanmt20/morrowveil)。

首次[GitHub Actions部署](https://github.com/fanmt20/morrowveil/actions/runs/47668365878)成功，来源为main，Pages build_type=workflow，HTTPS启用。产品源码冻结提交：2d58519a15e018ab4332e44b0df8641e37b7b68e；后续提交仅完成测试可移植性与正式交付材料。

| 检查 | 本地生产 | 实际公网 |
|---|---|---|
| npm ci / 单元 / strict构建 | 成功 / 10项通过 / 成功 | Actions同样成功 |
| 主E2E | 17/17 | 17/17 |
| 补充场景 | 8/8 | 8/8 |
| V1.3指南 | 29/29，75个视口组合 | 29/29，75个视口组合 |
| 顶部Start/Learn | 3语言×5种，15组 | 同样15组通过 |
| V1.2存储/退出专项 | 通过 | 通过 |
| 资源/刷新 | Pages子路径通过 | 50文件逐字节相同、5种hash刷新通过 |
| 页面/控制台/HTTP错误 | 未发现P0 | 0 / 0 / 0 |

完整公网主流程覆盖三语言五种方式、塔罗单张和三张、Journal保存回看、日签每日锁定和Guide状态保留。新介绍尺寸：375×812、390×844、430×932、768×1024、1440×900。所有浏览器均为独立测试配置、虚构输入，不涉及真实私人记录。

两页A4产品说明逐页渲染检查：无内容/页脚重叠，HTTPS链接正确，二维码从最终PDF渲染图中成功解码到真实网站。

原始研究和开发记录保留在本地；公开只包含匿名摘要、来源链接和必要的项目证据。公开80行评价没有用户身份、原评价ID或完整原文。

这些结果属于开发者/自动化验收。真实新手任务、日韩母语审校、真实移动设备检查仍待完成；没有真人满意度、耗时、转化或留存提升声明。无演示录屏完成声明。详见TEST_RESULTS.json、PUBLIC_CHECK.json及PDF_VALIDATION.json。
