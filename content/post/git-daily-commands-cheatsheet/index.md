---
title: "Git 日常协作与急救命令速查笔记"
date: 2026-12-16T10:00:00+08:00
slug: "git-daily-commands-cheatsheet"
image: "cover.jpg"
draft: false
description: "从仓库初始化、分支管理到误改回退、撤销暂存，把日常开发最高频的 Git 操作整理成一份可以随手翻的速查表。"
categories: ["开发工具"]
tags: ["Git", "GitHub", "效率"]
---
Git 命令多，但日常 90% 的操作都集中在下面这几组。建议收藏备用。
## 1. 新建仓库与首次提交
~~~bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin main
~~~
## 2. 分支操作
~~~bash
git branch                  # 查看本地分支
git switch -c feature/blog  # 新建并切换到新分支
git switch main             # 切回主分支
git merge feature/blog      # 将 feature 分支合并进当前分支
git branch -d feature/blog  # 删除已合并的本地分支
~~~
## 3. 状态查看与差异对比
~~~bash
git status                  # 查看工作区与暂存区状态
git diff                    # 查看未暂存的具体改动
git diff --staged           # 查看已暂存（git add 后）的改动
git log --oneline --graph   # 简洁查看提交历史
~~~
## 4. 常见“后悔药”（谨慎使用）
> 原则：优先使用可逆操作（restore、revert），不要轻易执行不可逆的 reset --hard。
| 场景 | 推荐命令 | 影响范围 |
| --- | --- | --- |
| 误把文件加入暂存区，想撤出 | `git restore --staged 文件名` | 只取消暂存，保留代码改动 |
| 改了文件还没 add，想放弃改动 | `git restore 文件名` | 丢弃该文件未暂存改动 |
| 上次 commit 信息写错了 | `git commit --amend -m "新信息"` | 修改最近一次本地提交 |
| 已经推送到远端的提交想撤销 | `git revert <commit-id>` | 生成一个反向提交，安全可协作 |
## 5. 同步远端更新
推送前先拉取远端最新代码，可以减少非快进（non-fast-forward）报错：
~~~bash
git pull --rebase origin main
git push origin main
~~~
