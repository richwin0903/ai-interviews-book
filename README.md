# AI 访谈精读本（AI Interviews Book）

基于 VitePress 搭建的 AI 行业深度访谈在线电子书合集站。聚焦一手长访谈的**无损字幕校对、按主题分章、中文全文检索与移动端舒适阅读**。

## 已收录访谈

- **第一本：张小珺访谈齐俊元（Today AI / 此间无限）**
  - 原节目：《张小珺Jùn｜商业访谈录》第 160 期（2026 年 8 月首次访谈 + 2026 年 10 月补充访谈，总时长约 4.5 小时）
  - 整理口径：完整保留 967 段原话与 `00:00`–`4:31:41` 全部时间戳，仅修正 ASR 语音识别错别字与中英文专有名词，并按主题分为 12 章。

## 本地预览与构建

```bash
# 安装依赖
npm install

# 本地开发预览（支持热更新与全文检索）
npm run docs:dev

# 生产构建（根路径 base = /，适用于 Cloudflare Pages / EdgeOne Pages / Vercel / 自有域名）
npm run docs:build

# 子路径构建（适用于 GitHub Pages 项目页 https://<user>.github.io/<repo>/）
DOCS_BASE=/ai-interviews-book/ npm run docs:build

# 一键构建并发布静态产物到 GitHub Pages（gh-pages 分支）
npm run docs:deploy
```

## 部署说明（含国内访问速度优化建议）

本站已内置以下前端优化：**零海外 Google Fonts / 外部 CDN 依赖**、**系统原生中文无衬线字体栈**、**VitePress 纯本地离线全文搜索**，并在 `DOCS_BASE` 上做了多平台兼容：

1. **腾讯云 EdgeOne Pages（国内直连最推荐）**
   - 绑定 GitHub 仓库 `main` 分支后，构建命令填 `npm run docs:build`，输出目录填 `docs/.vitepress/dist`，环境变量无需设置（默认 `DOCS_BASE=/`）。
   - 借助国内边缘节点，大陆用户无需代理即可秒开。
2. **Cloudflare Pages + 自定义域名（稳定免维护）**
   - 关联 GitHub 仓库 `main` 分支，构建命令 `npm run docs:build`，输出目录 `docs/.vitepress/dist`。
   - **关键提示**：`*.pages.dev` 在国内部分地区易受干扰，务必绑定一个自己的自定义域名。
3. **Vercel + 自定义域名**
   - 关联仓库 `main` 分支后自动识别或指定构建命令 `npm run docs:build`、输出目录 `docs/.vitepress/dist`。同样建议绑定个人域名以提升大陆连通性。
4. **GitHub Pages（`gh-pages` 分支发布，现已配好）**
   - 本仓库使用 `npm run docs:deploy`（脚本 [scripts/deploy-gh-pages.sh](scripts/deploy-gh-pages.sh)）将静态产物推送到 `gh-pages` 分支，并在仓库 `Settings -> Pages` 中选择 **Deploy from a branch -> `gh-pages` / `/ (root)`**。
   - **国内访问提示**：`github.io` 在大陆访问偶有波动或较慢，若面向国内读者公开发布，建议将域名或托管切到上述 1/2/3 方案。

## 如何新增后续访谈

1. 在 `docs/interviews/<访谈slug>/` 下新建 `index.md` 与按主题拆分的章节 Markdown 文件；
2. 在 `docs/.vitepress/config.mts` 的 `nav` 与 `sidebar` 中追加对应目录映射；
3. 在 `docs/index.md` 首页卡片中添加新书入口即可。

## 版权与免责声明

本站所有访谈文本均基于公开播客/视频节目导出字幕整理，原文版权归原节目出品方与受访嘉宾所有。本站仅用于非商业性质的文字校对、技术交流与个人学习查阅；如版权方有异议，请联系仓库维护者，核实后将第一时间下架或调整。
