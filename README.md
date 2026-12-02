# 医养技术笔记

持续记录医养大模型的数据、后训练和评测实践。[项目网站](https://alexasxu.github.io/medcare-engineering/)

## 新增文章

在 GitHub 的 `_posts/` 目录新建 Markdown 文件。文件名使用 `YYYY-MM-DD-英文短标题.md`。日期以北京时间为准，英文短标题用于生成文章链接。

文章从下列信息开始，随后写正文。把示例标题和简介换成文章内容。

```markdown
---
title: "文章标题"
description: "一句话说明这篇文章讲什么。"
topic: "模型评测"
---

## 正文小节

从这里开始写正文。
```

有公式时，在文章头部加入 `math: true`。用 `$$公式$$` 写行内公式，用独立段落中的 `$$` 包围块级公式。

将文件提交到 `main` 后，GitHub Pages 自动构建文章、更新首页列表并发布。到仓库的 [Actions](https://github.com/AlexasXu/medcare-engineering/actions) 查看构建状态。

修改文章时编辑原来的 Markdown。保留原文件名即可保留文章链接。新增或修改均可直接在 GitHub 网页完成。
