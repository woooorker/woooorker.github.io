---
title: "Linux 命令行生存指南：文件、权限、进程与网络"
date: 2026-12-05T10:00:00+08:00
slug: "linux-cli-survival-guide"
image: "cover.jpg"
draft: false
description: "登录一台陌生的 Linux 服务器，最先该敲哪几条命令？整理磁盘排查、文件查找、权限修改、后台运行和端口占用等高频场景。"
categories: ["开发工具"]
tags: ["Linux", "服务器", "命令行"]
---
无论是远程部署环境还是处理一台离线服务器，熟练使用命令行都能省下大量查资料的时间。
## 先看环境：我是谁，在哪台机器上
~~~bash
pwd                 # 当前所在目录
whoami              # 当前用户
uname -a            # 内核与系统架构信息
df -h               # 磁盘各分区剩余空间（先看磁盘是不是满了！）
free -h             # 内存使用情况
top                 # 实时进程与 CPU 占用（按 q 退出）
~~~
## 文件查找与磁盘占用排查
~~~bash
# 查找当前目录下名为 .condarc 的文件
find . -name ".condarc"

# 查找超过 500MB 的大文件，定位磁盘爆满元凶
find / -type f -size +500M 2>/dev/null

# 统计当前目录下一级子目录占用空间并排序
du -sh ./* | sort -h
~~~
## 权限与可执行文件
~~~bash
chmod +x script.sh          # 给脚本增加执行权限
chmod 755 script.sh         # 所有者 rwx，组和其他用户 r-x
chown user:group file.txt   # 修改文件所属用户和用户组
~~~
## 后台运行与日志查看
想让训练脚本或长任务在断开 SSH 后继续运行：
~~~bash
# 后台运行并把输出写入 app.log，断开终端不中断
nohup python train.py > app.log 2>&1 &

# 实时追踪日志最后 100 行
tail -n 100 -f app.log
~~~
## 端口占用与网络连通性
~~~bash
# 查看某个端口被哪个进程占用
ss -tunlp | grep 8000

# 测试目标地址连通性
ping -c 4 mirrors.tuna.tsinghua.edu.cn
~~~
