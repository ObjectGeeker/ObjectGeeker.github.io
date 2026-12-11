# Object 的技术空间

使用 Hugo 0.169.0 构建的中文个人博客。页面由 Hugo 模板、CSS 和少量 JavaScript 组成。

## 本地预览

```sh
hugo server -D
```

打开终端显示的地址，默认是 <http://localhost:1313/>。加上 `-D` 可预览草稿。

检索文章需要先用 Pagefind 生成索引。安装 Node.js 后，在博客目录运行以下命令。

```sh
npm ci
npm run build -- --baseURL http://localhost:1414/
npm run preview
```

打开 <http://localhost:1414/search/>。文章修改后重新构建即可更新索引。普通的 `hugo server` 可继续用于写作和实时预览。

## 修改和写作

- 在 `hugo.toml` 修改站名、描述和导航，取消 `params.github` 的注释即可添加 GitHub 主页链接。
- 在 `content/_index.md` 修改首页介绍，在 `content/about.md` 编辑关于页。
- 运行 `hugo new content posts/my-post.md` 创建草稿。修改标题、摘要和标签，在 `categories` 中填写分类，例如 `categories = ['建站']`。写好后把 `draft` 改为 `false`。文件名默认决定文章地址，发布后尽量保持稳定。

## GitHub Pages

将源码推送到公开的 `<账号>.github.io` 仓库。在 GitHub 仓库的 **Settings → Pages** 中把发布来源设为 **GitHub Actions**，随后在 **Actions → Deploy Hugo to GitHub Pages** 首次手动运行，或推送到 `main` 自动运行。

部署地址可在工作流的部署步骤中查看。工作流从 GitHub Pages 读取站点网址，构建 Hugo 页面，再生成 Pagefind 文章索引。生成的 `public/` 目录由工作流上传。
