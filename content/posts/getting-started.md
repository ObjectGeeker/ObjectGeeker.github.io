+++
title = '从一篇 Markdown 开始'
date = 2026-12-11T00:00:00+08:00
description = '用 Hugo 写一篇文章，从创建草稿、本地预览到发布。'
categories = ['建站']
tags = ['Hugo', '博客']
+++

博客的第一篇文章，先留给以后会反复用到的写作流程。

## 创建草稿

在博客目录里运行以下命令。Hugo 会在 `content/posts/` 下创建带日期和标题的 Markdown 文件。

```sh
hugo new content posts/my-next-post.md
hugo server -D
```

在浏览器打开终端显示的地址，检查段落、链接和代码块。为文章填上一句摘要，方便读者在列表里判断是否要展开。

## 发布文章

把文章开头的 `draft` 改为 `false`，提交后推送到 `main`。GitHub Actions 会重新构建网站，新文章会同时出现在首页、文章列表、归档和 RSS 中。
