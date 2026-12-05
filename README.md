# TheOne 的blog · Sn Typecho Blog

一个面向个人技术写作的双形态博客项目：既包含可安装到 Typecho 的原创主题 `sn-handsome`，也包含可直接部署到 GitHub Pages 的静态站 `docs/`。项目强调可维护性、可验证发布和清爽阅读体验，而不是把动态博客硬塞进静态托管。

- GitHub Pages：https://okyody.github.io/sn-typecho-blog/
- Typecho 站点：https://musesn.dpdns.org/
- 主题目录：`usr/themes/sn-handsome/`（TheOne Lab，目录名兼容保留）
- 静态站目录：`docs/`
- 构建索引：`python3 tools/build_site_index.py`
- 本地校验：`python3 tools/validate_site.py`

## 为什么做成双形态

GitHub Pages 只能托管 HTML、CSS、JavaScript 等静态文件，不能运行 PHP、Typecho 后台、数据库或评论系统。这个仓库把边界拆清楚：

| 形态 | 适合场景 | 能力边界 |
| --- | --- | --- |
| TheOne Lab Typecho 主题 | 需要后台发文、评论、分类标签和动态管理 | 需要 PHP + 数据库主机 |
| GitHub Pages 静态站 | 免费托管、稳定阅读、公开归档 | 静态页面，发布靠文件更新 |
| 双站同步 | 同一篇文章同时出现在静态站和 Typecho 站 | 需要发布流程保证两边内容一致 |

## 架构

```mermaid
flowchart LR
  A[写作与选题] --> B[静态文章 HTML]
  A --> C[Typecho 后台]
  B --> D[本地校验 tools/validate_site.py]
  D --> E[GitHub Pages docs/]
  C --> F[EC2 Typecho]
  E --> G[读者]
  F --> G
```

## 功能

### 静态站 `docs/`

- 1080px 双栏阅读布局，粘性导航、夜间模式、回到顶部。
- 首页文章卡片、图片留存、标签云、站点公告和作者面板。
- 归档页支持关键词搜索与分类筛选。
- 文章页支持阅读进度、自动目录、代码复制按钮、复制链接和外链安全属性。
- 命令面板支持 `Ctrl/⌘ + K` 全站搜索，索引由构建脚本生成。
- 首页与技术页包含交互式系统图、发布流水线模拟器、搜索索引实验与缓存策略实验。
- Service Worker 预缓存核心页面，弱网时可打开已缓存内容。
- SEO 基础：canonical、Open Graph、Twitter Card、JSON-LD、RSS、sitemap、robots、Web App Manifest。
- `editor.html` 提供图片拖拽/粘贴预览、Markdown 轻量渲染和 GitHub Contents API 上传图片的可选流程。

### TheOne Lab Typecho 主题 `sn-handsome`

- 卡片式首页、侧边栏作者卡、分类/标签/归档模块。
- 文章头图、摘要字段、阅读时长估算、夜间模式和回到顶部。
- 文章页输出基础 SEO 元信息与 BlogPosting JSON-LD。
- 主题设置包含 Logo 文字、首页标题、副标题、头像、作者简介、侧边栏模块和页脚文字。

## 快速开始

### 预览静态站

```bash
cd docs
python3 -m http.server 8000
```

打开 `http://127.0.0.1:8000/`。

### 校验仓库

```bash
python3 tools/validate_site.py
node --check docs/assets/app.js
node --check usr/themes/sn-handsome/assets/app.js
```

构建脚本会从文章 HTML 生成搜索索引、RSS 与 sitemap。校验脚本会检查 HTML 结构、内部链接、图片 alt、页面 title/description、RSS/sitemap、搜索索引、Service Worker 与 JavaScript 语法，并输出可读的失败位置。

### 安装 TheOne Lab Typecho 主题

1. 在支持 PHP 的环境安装 Typecho。
2. 把 `usr/themes/sn-handsome` 复制到 Typecho 的 `usr/themes/` 目录。
3. 登录后台，在「外观」中启用 `Sn Handsome`。
4. 在主题设置中填写站点信息；写文章时可填写「文章头图」和「摘要」字段。

### 部署 GitHub Pages

1. 打开仓库 `Settings` → `Pages`。
2. 选择 `Deploy from a branch`。
3. Branch 选择 `main`，Folder 选择 `/docs`。
4. 保存后等待 GitHub 发布。

## 内容维护约定

- 新文章放在 `docs/posts/YYYY-MM-DD-<slug>.html`。
- 首页「最新发布」最多保留 6 张卡片；归档页保留完整入口。
- 文章页标题格式为 `文章标题 · TheOne 的blog`。
- 站点公告保持：`个人博客，技术留存，分享。`
- 发布前运行校验脚本，避免坏链接、缺失图片说明或元信息遗漏。

## 路线图

- 继续扩展构建期生成能力，减少手工维护。
- 为 TheOne Lab Typecho 主题增加更细的字体、代码块和表格样式。
- 增加无障碍检查：键盘焦点、对比度和减少动画偏好。
- 增加图片尺寸与性能预算，避免封面资源失控。

## 说明

本项目为原创实现，不包含 Typecho 核心代码，也不包含第三方付费主题的代码或素材。Typecho 本身请从其官方渠道获取。
