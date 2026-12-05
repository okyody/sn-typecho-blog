# Contributing

欢迎提交改进。提交前请先运行：

```bash
python3 tools/validate_site.py
node --check docs/assets/app.js
node --check usr/themes/sn-handsome/assets/app.js
```

约定：

- 新文章放在 `docs/posts/YYYY-MM-DD-<slug>.html`。
- 首页最新发布最多保留 6 张卡片，归档页保留完整入口。
- 不复制第三方付费主题的代码、图片或文案。
- 修改样式时同时检查桌面与移动端，并保留夜间模式可用性。
