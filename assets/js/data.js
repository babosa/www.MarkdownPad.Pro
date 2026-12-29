/* ==========================================================================
   MarkdownPad.Pro 官网 — 内容数据（与产品原型同源）
   ========================================================================== */
(function (global) {
  'use strict';

  /* 6 种主题风格（5 套卡片主题 + 无主题）—— 与产品 0.5.0「主题风格」面板完全一致 */
  var THEMES = [
    { id: 'plain', cls: 'card-plain', plain: true, zh: '无主题', en: 'No theme', accent: '#24292f', soft: '#f3f5f8', base: '#ffffff', fg: '#24292f', border: '#d9dfe6',
      zhDesc: '纯白语义化正文，不带卡片装饰，适合嵌入站点或 CMS', enDesc: 'Plain semantic article with no card chrome — made for sites and CMS' },
    { id: 'techblue', cls: 'card-techblue', zh: '科技蓝', en: 'Tech Blue', accent: '#0066ff', soft: '#e8f1ff', base: '#ffffff', fg: '#1c1f23', border: '#d6e4ff',
      zhDesc: '蓝红双色点缀，适合技术博客与产品发布', enDesc: 'Blue-red accents, great for tech posts and launches' },
    { id: 'orange', cls: 'card-orange', zh: '活力橙', en: 'Vibrant Orange', accent: '#ff6a00', soft: '#fff0e5', base: '#ffffff', fg: '#111111', border: '#ffd9bf',
      zhDesc: '暖橙渐变，适合电商与运营类内容', enDesc: 'Warm orange, suited to commerce and ops content' },
    { id: 'notebook', cls: 'card-notebook', zh: '笔记本', en: 'Notebook', accent: '#3498db', soft: '#eaf3fb', base: '#f5f5f5', fg: '#2c3e50', border: '#d6e6f5',
      zhDesc: '横线纸张与手写感，适合笔记与教程', enDesc: 'Ruled paper feel, suited to notes and tutorials' },
    { id: 'brief', cls: 'card-business', zh: '商务简报', en: 'Business Brief', accent: '#3b82f6', soft: '#eaf1ff', base: '#ffffff', fg: '#1e3a8a', border: '#d6e2f8',
      zhDesc: '克制留白，适合对外交付与汇报', enDesc: 'Restrained whitespace for client deliverables' },
    { id: 'crimson', cls: 'card-crimson', zh: '绯红画报', en: 'Crimson Editorial', accent: '#ff0033', soft: '#fff0f2', base: '#ffffff', fg: '#111111', border: '#f2d7db',
      zhDesc: '高对比黑白红，适合观点与随笔', enDesc: 'High-contrast black, white and red for essays' }
  ];


  /* 官网演示文档 */
  var DEMO_DOC = {
    zh: '---\ntitle: Markdown 转图片 / PDF / HTML：一份文档，三种成品\nauthor: 林墨\ndate: 2026-12-20\n---\n\n# Markdown 转图片 / PDF / HTML：一份文档，三种成品\n\n[TOC]\n\n写完一份文档，最尴尬的时刻往往不是写作，而是**交付**。你发出去的 `.md` 文件，对方多半打不开；截图发过去，又丢了目录、链接和代码。\n\n这份文档本身就是一个例子：它由 MarkdownPad.Pro 写成，导出为**一个 HTML 文件**——没有外部依赖，换一台没有网络的电脑，双击打开，它仍然长这样。\n\n## 为什么要转成图片、PDF 或 HTML\n\n一份合格的交付物，至少要满足三个条件：\n\n1. **双击就能看** —— 不需要装编辑器，不需要联网；\n2. **不裂图** —— 图片、公式、图表、代码高亮都跟着文件走；\n3. **看着体面** —— 排版、间距、字号，经得起收件人挑剔的眼光。\n\n> [!TIP]\n> 好的导出，是收件人打开文件的那一刻，不需要你多做任何解释。\n\n## 一份文档里该有什么\n\n| 元素 | 写法 | 导出后的表现 |\n| --- | :--- | :---: |\n| 表格 | `| 列 | 列 |` | 对齐、边框、斑马纹 |\n| 任务列表 | `- [x] 完成` | 只读复选框 |\n| 代码块 | ` ```ts ` | 代码高亮内联 |\n| 公式 | `$E = mc^2$` | 静态 HTML，无需 JS |\n\n### 任务清单\n\n- [x] 样式与图片内嵌进一个文件\n- [x] 目录锚点可点击跳转\n- [ ] 换一台电脑打开，观感仍然一致\n\n### 代码与公式\n\n```ts\n// 预览与导出共用同一条管线\nexport function buildExport(md: string, theme: Theme) {\n  const html = render(md, theme);            // 解析 → 净化 → 增强\n  return pack(html, { inlineAssets: true }); // 样式、图片、字体全部内嵌\n}\n```\n\n行内公式 $E = mc^2$ 写起来毫不费力；块级公式也一样：\n\n$$\n\\frac{\\partial u}{\\partial t} = \\alpha \\nabla^2 u\n$$\n\n### 流程图\n\n```mermaid\nflowchart LR\n  A[Markdown 源码] --> B[解析] --> C[净化] --> D[增强] --> E[HTML]\n```\n\n### 快捷键与小技巧\n\n按下 [[Ctrl]] + [[S]] 保存，[[Ctrl]] + [[Shift]] + [[E]] 直接打开导出页。正文里还可以用 ==高亮== 标记重点，用 x^2^ 写平方、H~2~O 写下标，或者用 :sparkles: 点缀一下。\n\n::: tip 导出小贴士\n导出页右侧的预览就是最终产物。改主题、改选项，它会实时刷新——所见即所得，不会"预览好看、导出跑版"。\n:::\n\n## 混合 HTML\n\nMarkdown 中可以直接书写原始 HTML：\n\n<details open>\n<summary>展开查看</summary>\n<p>行内 <mark>高亮</mark>、<kbd>Ctrl</kbd> + <kbd>S</kbd> 与 <span style="color:#1564bb">彩色文字</span>。</p>\n</details>\n\n## 导出前检查\n\n- [ ] 本地图片是否都能解析\n- [ ] 是否有缺失或过大的图片\n- [ ] 文档里是否混入了 `<script>` 等危险节点\n\n> 以上检查会在点击"导出"时自动完成，先告诉你结论再导出。',
    en: '---\ntitle: Markdown to Image / PDF / HTML: one document, three outputs\nauthor: Lin Mo\ndate: 2026-12-20\n---\n\n# Markdown to Image / PDF / HTML: one document, three outputs\n\n[TOC]\n\nThe most awkward moment when writing a document is rarely the writing — it is the **hand-off**. Send someone a `.md` file and they probably cannot open it; send a screenshot and the table of contents, links and code are gone.\n\nThis document is its own example: it was written in MarkdownPad.Pro and exported as **one HTML file** — no external dependencies, so on a computer with no network, a double-click still shows exactly this.\n\n## Why convert to image, PDF or HTML\n\nA deliverable worth sending has to meet at least three conditions:\n\n1. **Opens on a double-click** — no editor to install, no network required;\n2. **Nothing breaks** — images, math, diagrams and code highlighting all travel with the file;\n3. **Looks presentable** — typography, spacing and type scale survive a picky reader.\n\n> [!TIP]\n> A good export is one where the recipient opens the file and needs no explanation from you.\n\n## What belongs in a document\n\n| Element | Syntax | Result after export |\n| --- | :--- | :---: |\n| Table | `| Col | Col |` | Alignment, borders, zebra stripes |\n| Task list | `- [x] Done` | Read-only checkboxes |\n| Code block | ` ```ts ` | Inlined code highlighting |\n| Math | `$E = mc^2$` | Static HTML, no JS needed |\n\n### Checklist\n\n- [x] Styles and images embedded in one file\n- [x] TOC anchors jump on click\n- [ ] Opens on another computer and still looks the same\n\n### Code and math\n\n```ts\n// Preview and export share one pipeline\nexport function buildExport(md: string, theme: Theme) {\n  const html = render(md, theme);            // parse → sanitize → enhance\n  return pack(html, { inlineAssets: true }); // styles, images, fonts all inlined\n}\n```\n\nInline math $E = mc^2$ is effortless to write, and so is block math:\n\n$$\n\\frac{\\partial u}{\\partial t} = \\alpha \\nabla^2 u\n$$\n\n### Flowchart\n\n```mermaid\nflowchart LR\n  A[Markdown source] --> B[Parse] --> C[Sanitize] --> D[Enhance] --> E[HTML]\n```\n\n### Shortcuts and tricks\n\nPress [[Ctrl]] + [[S]] to save, [[Ctrl]] + [[Shift]] + [[E]] to open the export page. In the body you can also use ==highlight== to mark key points, x^2^ for squares, H~2~O for subscripts, or :sparkles: for a little sparkle.\n\n::: tip Export tips\nThe preview on the right of the export page is the final output. Change the theme or any option and it refreshes live — what you see is what you get, with no "looks fine in preview, breaks on export".\n:::\n\n## Mix in HTML\n\nRaw HTML works directly inside Markdown://n//n<details open>\n<summary>Open to see</summary>\n<p>Inline <mark>mark</mark>, <kbd>Ctrl</kbd> + <kbd>S</kbd> and <span style="color:#1564bb">colored text</span>.</p>\n</details>\n\n## Pre-export checks\n\n- [ ] Every local image resolves\n- [ ] No missing or oversized images\n- [ ] No dangerous nodes such as `<script>` slipped into the document\n\n> These checks run automatically when you click "Export" — you see the verdict before anything is written.'
  };

  /* Hero 演示文档：随输入逐字出现，展示 输入 → 预览 → 换主题 → 导出 的完整流程 */
  var HERO_DOC = {
    zh: '---\ntitle: Markdown 转图片 / PDF / HTML\nauthor: 林墨\ndate: 2026-12-20\n---\n\n# Markdown 转图片 / PDF / HTML\n\n一份文档，三种成品：**长图**、**PDF**、**HTML**。\n\n## 为什么要转\n\n- 发到社交网络，一张长图读完\n- 样式、图片、公式全部内嵌\n- 换台电脑双击打开，依然长这样\n\n## 导出前检查\n\n- [x] 图片是否都能解析\n- [x] 是否混入 `<script>` 等危险节点\n\n## 换主题，一键导出\n\n> [!TIP]\n> 预览与导出共用一条管线——所见即所得。',
    en: '---\ntitle: Markdown to Image / PDF / HTML\nauthor: Lin Mo\ndate: 2026-12-20\n---\n\n# Markdown to Image / PDF / HTML\n\nOne document, three outputs: **image**, **PDF**, **HTML**.\n\n## Why convert\n\n- One long image reads like a post on any feed\n- Styles, images and math all stay inside the file\n- Opens on another computer and looks the same\n\n## Pre-export checks\n\n- [x] Every local image resolves\n- [x] No `<script>` or other risky nodes\n\n## Pick a theme, export\n\n> [!TIP]\n> Preview and export share one pipeline — what you see is what you get.'
  };

  /* 主题画廊用的短文档 */
  var GALLERY_DOC = {
    zh: '# 季度产品简报\n\n把 Markdown 转成**图片、PDF 或 HTML**。样式、图片、公式与图表全部内嵌进一个文件。\n\n## 本期重点\n\n| 项目 | 进展 |\n| --- | :---: |\n| 转图片 / PDF / HTML | 已上线 |\n| 导出前校验 | 已上线 |\n\n- [x] 目录锚点可点击跳转\n- [x] 代码高亮内联\n\n> [!TIP]\n> 预览与导出共用同一条渲染管线。\n\n```ts\nconst html = render(md, theme)\n```',
    en: '# Quarterly product brief\n\nTurn Markdown into an **image, a PDF or HTML**. Styles, images, math and diagrams all travel inside one file.\n\n## Highlights\n\n| Item | Status |\n| --- | :---: |\n| Image / PDF / HTML export | Shipped |\n| Pre-export checks | Shipped |\n\n- [x] TOC anchors jump on click\n- [x] Code highlighting inlined\n\n> [!TIP]\n> Preview and export share one rendering pipeline.\n\n```ts\nconst html = render(md, theme)\n```'
  };


  global.SITE_DATA = {
    THEMES: THEMES,
    DEMO_DOC: DEMO_DOC,
    HERO_DOC: HERO_DOC,
    GALLERY_DOC: GALLERY_DOC
  };
})(window);
