# Sn Typecho Blog

一个基于 Typecho 的个人博客主题程序，包含可直接安装到 Typecho 的原创主题 `sn-handsome`，以及可由 GitHub Pages 托管的静态演示站 `docs/`。

## 重要说明

GitHub Pages 只能托管 HTML、CSS、JavaScript 等静态文件，不能运行 PHP，也不能运行 Typecho 的后台、数据库和评论系统。因此：

- 真正使用 Typecho 写文章、评论和管理后台时，需要把 Typecho 部署到支持 PHP 的主机、VPS 或云服务器。
- GitHub 可以托管本仓库源码，也可以托管 `docs/` 里的静态演示/静态导出站。
- 如果只想用 GitHub 免费挂博客页面，可以使用 `docs/` 静态站；如果想用 Typecho 后台发文，请使用 PHP 主机运行 Typecho，再把主题目录复制进去。

## Typecho 主题安装

1. 先在支持 PHP 的环境安装 Typecho。
2. 把本仓库的 `usr/themes/sn-handsome` 目录复制到你的 Typecho 站点的 `usr/themes/` 目录下。
3. 登录 Typecho 后台，进入「外观」启用 `Sn Handsome`。
4. 在主题设置里填写站点副标题、头像、侧边栏模块和页脚文字。
5. 写文章时可填写自定义字段「文章头图」和「摘要」。

主题目录结构：

```text
usr/themes/sn-handsome/
├── index.php
├── header.php
├── footer.php
├── sidebar.php
├── post.php
├── page.php
├── archive.php
├── comments.php
├── 404.php
├── functions.php
├── style.css
└── assets/app.js
```

## GitHub Pages 静态站

`docs/` 是一个可直接发布的静态博客站，首页采用子比主题常见的模块化阅读布局：顶部导航、精选横幅、专题入口、分类切换、卡片/列表/多图文章列表、作者侧边栏、热门排行和标签云。它是原创实现，不包含子比主题的代码或素材。

`docs/editor.html` 是前端发布页：图片可拖拽、粘贴或选择后在本机即时预览，并自动插入正文；填入只限本仓库 Contents 写入的 GitHub 细粒度令牌后，可通过 GitHub Contents API 把图片传到 `docs/assets/uploads/`，预览随即切换到 GitHub Raw 地址。GitHub Pages 本身不能接收上传，令牌只在当前页面使用。

启用方式：

1. 打开 GitHub 仓库的 `Settings`。
2. 进入 `Pages`。
3. 在 `Build and deployment` 中选择 `Deploy from a branch`。
4. Branch 选择 `main`，Folder 选择 `/docs`。
5. 保存后等待 GitHub 发布，地址通常为 `https://<username>.github.io/sn-typecho-blog/`。

## 本地预览静态站

```bash
cd docs
python3 -m http.server 8000
```

然后打开 `http://127.0.0.1:8000/`。

## 说明

本主题为原创实现，视觉上借鉴清爽卡片式博客阅读体验，不包含 Typecho 核心代码，也不包含第三方付费主题的代码或素材。Typecho 本身请从其官方渠道获取。
