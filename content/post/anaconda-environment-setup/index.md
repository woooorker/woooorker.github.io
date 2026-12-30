---
title: "使用 Anaconda 配置 Python 环境"
date: 2022-04-20T10:00:00+08:00
slug: "anaconda-environment-setup"
draft: false
description: "个人在 Linux 服务器上安装 Anaconda、切换清华镜像源、创建与切换虚拟环境以及安装 PyTorch / Python 包的实操记录。"
categories: ["环境配置"]
tags: ["Python", "Anaconda", "Linux"]
url: "/2022/04/20/使用Anaconda配置环境/"
aliases: ["/p/anaconda-environment-setup/"]
---
> 本文最早发布于 2022-04-20（Hexo 旧博客），现已完整迁移到新版博客。
## Windows
Windows 系统下直接从 Anaconda 官网或镜像站下载安装包，按默认选项安装即可（安装时注意勾选“添加到环境变量”或在 Anaconda Prompt 中操作）。
## Linux
### 1. 下载 Anaconda 安装包
可从清华大学开源软件镜像站获取安装包：
<https://mirrors.tuna.tsinghua.edu.cn/anaconda/archive/Anaconda3-2021.11-Linux-x86_64.sh>

下载后将安装包传输到 Linux 系统中。
### 2. 运行安装命令
~~~bash
# 运行此命令以安装 Anaconda
sh Anaconda3-2021.11-Linux-x86_64.sh
~~~
### 3. 切换 Anaconda 镜像源（清华大学镜像源）
- 找到 Linux 用户根目录下的 `.condarc` 配置文件（若没有则新建）；
- 使用下面的配置信息替换原有内容：
~~~yaml
channels:
  - defaults
show_channel_urls: true
default_channels:
  - https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/main
  - https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/r
  - https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/msys2
custom_channels:
  conda-forge: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
  msys2: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
  bioconda: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
  menpo: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
  pytorch: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
  pytorch-lts: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
  simpleitk: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
~~~
### 4. 创建 Anaconda 虚拟环境
~~~bash
# 创建虚拟环境：conda create -n <环境名称> python=3.x
conda create -n myenv python=3.9

# 安装 PyTorch（CPU 版本）
conda install pytorch torchvision torchaudio cpuonly -c pytorch

# 安装 PyTorch（CUDA 10.2 版本）
conda install pytorch torchvision torchaudio cudatoolkit=10.2 -c pytorch

# 安装 PyTorch（CUDA 11.3 版本）
conda install pytorch torchvision torchaudio cudatoolkit=11.3 -c pytorch
~~~
### 5. 切换 Anaconda 虚拟环境
~~~bash
conda activate <环境名称>
~~~
### 6. 安装 Python 包
~~~bash
# 使用 conda 指令安装
conda install <包名>

# 使用 pip 指令安装
pip install <包名>
~~~
## 补充：日常维护常用命令
~~~bash
# 查看所有虚拟环境
conda env list

# 退出当前环境
conda deactivate

# 删除指定环境
conda remove -n myenv --all

# 清理下载缓存，释放磁盘空间
conda clean -a
~~~
