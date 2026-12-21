# 项目规则

## 定位
- 交博士个人主页：单页静态站点，二次元「秋野档案」风格，主题黄。
- 文案只写已知事实，不编造经历、数据或链接；B 站暂不放链接。

## 技术约束
- 仅原生 HTML / CSS / JavaScript；无框架、无构建工具、无后端、无数据库、无外部字体或 CDN。
- 文件：index.html、styles.css、script.js、assets/。
- 保持 title、description、canonical、Open Graph、Twitter Card、favicon 完整；og 地址基于 https://jiaoboshi.github.io/myhome/。

## 视觉规范
- 主题黄 #F2B43A，亮黄 #FFD35C，浅黄 #FBE9B7 / #FFF3D0，奶油白 #FFF8E6 / #FFFDF6，夜蓝 #22303F，锈红 #B4503A，天青 #7E99AB。
- 标题用系统圆体（YouYuan / 幼圆），正文用系统黑体；不引外部字体。
- 语言：粗墨蓝描边 + 硬偏移投影、贴纸式标签微旋转、黄色马克笔高亮、阿伊努风几何回纹带。
- 头像用 assets/头像.png；assets/阿伊努.webp 只作配色与氛围参考，不铺作背景。
- 避免模板感：不用圆角卡片网格、渐变按钮、逐区淡入上滑、标题单字变色、全大写小标签、整句中点分隔、箭头后缀。

## 交互与适配
- 断点 900 / 820 / 640 / 420，clamp() 字号，无横向溢出，点击区 ≥44px。
- 动效仅在 prefers-reduced-motion: no-preference 下启用；减少动态时静态展示。
- 语义标签、图片 alt、键盘可操作、清晰 focus-visible、对比度达标。

## 验证
- node --check script.js。
- 无头浏览器检查 1440px 与 390px 截图、无控制台报错、无横向溢出。
- 未经明确要求不提交、不推送。
