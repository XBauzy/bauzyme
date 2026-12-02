# bauzyme · 拾页

个人博客与 AI 分享站。**纯静态多页站点**，手写 HTML / CSS / JS，无 UI 框架、无运行时依赖；Vite 只负责打包，产物是一个 `dist/` 目录。

## 页面

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页：大标题、精选文章（1 大 3 小）、AI 卡片、联系入口 |
| `blog.html` | 文章列表，支持按「AI 实践 / 阅读笔记 / 工作随笔」前端筛选 |
| `article.html` | 文章详情版式示例（引文、代码块、图注、阅读进度条） |
| `ai.html` | AI 分享：工具箱、可一键复制的提示词、模型分工表 |
| `about.html` | 关于：正文 + 站点信息 / 联系 / 更新日志 |

样式与脚本各一份，五个页面共用：

```
assets/css/style.css   设计令牌、布局、组件、响应式（按区块注释分隔）
assets/js/main.js      移动端导航 / 分类筛选 / 复制提示词 / 阅读进度 / 年份
assets/img/cover.jpg   全站默认封面图（1000×1334，约 230KB）
```

## 本地开发

```bash
npm install
npm run dev      # 本地预览，默认 http://localhost:5173
npm run build    # 产物输出到 dist/
npm run preview  # 预览构建结果
```

> `main.js` 以 `type="module"` 引入。直接双击 `index.html`（file:// 协议）时脚本会被浏览器拦截，
> 导航折叠、筛选、复制这类交互会失效——请用 `npm run dev` 或 `npm run preview` 查看。

## 部署

根目录 `esa.jsonc` 是腾讯云 EdgeOne Pages 的配置：`npm install` → `npm run build` → 发布 `dist/`。
推送到 `main` 分支即自动构建，控制台不用改设置。

换其他平台同理：构建命令 `npm run build`，输出目录 `dist`。

## 修改指南

- **改站名**：全站搜 `拾页`；副标题搜 `个人博客 / AI 手记`。
- **加一篇文章**：复制 `article.html` → 改文件名与标题 → 替换正文；再到 `blog.html` 复制一张 `.card`，改标题、日期、链接，`data-cat` 填分类键。
- **分类筛选**：卡片上的 `data-cat` 与筛选按钮的 `data-filter` 对应，现为 `ai` / `read` / `life`；新增分类要同时改这两处。
- **换封面图**：把 `<div class="cover cover--a"></div>` 换成 `<img class="cover" src="assets/img/xxx.jpg" alt="">`，
  `.cover` 已处理好圆角与裁切；图片放进自己的目录（如 `assets/img/`）就会被 Vite 打包。

## 封面图怎么换

全站封面现在都指向 `assets/img/cover.jpg`。换法有两种：

1. **整体替换**：直接用新图片覆盖 `assets/img/cover.jpg`（同名即可，不用改任何 HTML）。
2. **单篇换图**：把某一篇的 `<img class="cover" src="assets/img/cover.jpg" ...>` 改成自己的图片路径。

裁切：不同位置的比例不同——首页大卡 16:9、文章头图 21:9、列表页 16:9、侧栏小卡 1:1，
图片一律 `object-fit: cover` 裁切，不会变形。焦点位置由 `assets/css/style.css` 里
`img.cover { object-position: 50% 38% }` 控制，想让画面偏上或偏下改这个百分比即可。

建议上传前压到 **宽度 1000–1200px、200KB 左右**，页面加载更快。

## 设计

- 主色 `#1b4d3e` 深松绿，底色 `#faf9f6` 暖白，正文近黑 `#15171b`。
- 正文栏宽 704px，卡片区最大 1120px；字号用 `clamp()` 流体缩放。
- 断点：940px（两栏改一栏）、720px（导航折叠、边距收紧）。
- 无 Cookie、无统计、无第三方字体，离线可用。
