# 刷题与考试练习应用

一套离线可用的刷题与考试练习应用，提供 **Windows 便携 exe**、**Android 安装包 apk** 和 **网页在线版** 三种使用方式，三端共用同一套题库与功能。

内置 1670 道题、3 个题库、10 个章节模块：

- 马克思主义基本原理：975 题（单选题、判断题）
- 市场营销：500 题（单选题、判断题）
- 大学英语（上）：195 题（单词匹配、常用短语、汉译英、英译汉、完型填空、选词填空）

## 下载与使用

| 设备 | 获取方式 | 使用方法 |
|---|---|---|
| Windows 电脑 | 本仓库 **Releases** 中的 `QuizApp-Windows-1.0.0.exe` | 下载后双击即运行，单文件便携版，无需安装 |
| Android 手机 | 本仓库 **Releases** 中的 `QuizApp-Android-1.0.0.apk` | 下载后点开安装（需允许「安装未知来源应用」） |
| 网页版 | 本项目的 GitHub Pages 在线链接 | 浏览器直接打开即可使用，无需下载、无需安装 |

> 首次发布后，把 GitHub Pages 地址和 Releases 地址填到本节，访客打开仓库首页就能直接找到三个入口。

## 主要功能

- **自由练习 / 模拟考试**：即时判题（题号绿色对、红色错）、答对自动下一题可开关、可打乱题目、模拟考试到时或全答完自动交卷，新卷与上一套重复题控制在 0～5 题。
- **错题机制**：答错自动收录；需连续答对 2 次才移出错题本，答错立即归零，避免蒙对一次就放过；音效与微震动反馈可一键开关。
- **掌握报告**：按题库展示「掌握度总览 → 章节掌握雷达图 → 模块正确率明细」，点击任意模块直接进入该模块的薄弱题练习（错题优先）。首页默认折叠，可一键展开。
- **学习统计**：累计作答、累计答对、正确率、当前错题按逐题作答日志实时同步；首页底部显示最新 3 条练习记录与正确率最高的 3 次模拟考试成绩。
- **背题模式与收藏夹**：按题库 / 章节筛选，支持只看错题；收藏按题库分类管理。
- **断点续答**：退出、切后台或中断后重进，询问是否继续上次练习 / 考试并恢复原题号与作答记录。
- **题库导入导出**：支持新建题库或追加到现有题库，可粘贴文字、JSON 或图片识别；导出支持单个或全部题库 ZIP，按题库建文件夹。
- **AI 解析接口**：支持豆包、DeepSeek、通义千问、ChatGPT 及自定义 OpenAI 兼容接口；仅在答错且题目无解析时生成并缓存解析，失败显示原因并可重试。

## 上传到 GitHub

### 第 1 步：要上传的文件清单（照这个来，别多也别少）

上传到**仓库根目录**的文件共 7 个：

```
index.html          ← 从 quiz-app/ 里拿
styles.css          ← 从 quiz-app/ 里拿
app.js              ← 从 quiz-app/ 里拿
data.js             ← 从 quiz-app/ 里拿
english_bank.js     ← 从 quiz-app/ 里拿
README.md           ← 本文件
.gitignore          ← 本文件
```

**另外单独上传 2 个安装包**（不提交进仓库代码，只作为 Release 附件）：

```
releases/QuizApp-Windows-1.0.0.exe   （约 71 MB）
releases/QuizApp-Android-1.0.0.apk   （约 681 KB）
```

**不要上传**：`packaging/`（本地打包工程与工具链，2 GB）、`.workbuddy/`（会话数据）。这两个已被 `.gitignore` 排除，直接拖进仓库时也不会被提交。

### 第 2 步：创建仓库并上传网页

1. 打开 GitHub → 右上角 **+** → **New repository**，仓库名随意（如 `quiz-practice`），建议选 **Public**，勾选 **Add a README file**，点 **Create repository**。
2. 在仓库页面点 **Add file → Upload files**，把上面 7 个文件（5 个网页文件 + `README.md` + `.gitignore`）一次性拖进去，点 **Commit changes**。
   - 提示：网页文件必须放在**仓库根目录**，不能套在 `quiz-app/` 文件夹里，否则 Pages 找不到 `index.html`。

### 第 3 步：开启网页版（GitHub Pages）

1. 仓库顶部 **Settings → Pages**。
2. **Build and deployment → Source** 选 **Deploy from a branch**。
3. **Branch** 选 `main`，文件夹选 `/ (root)`，点 **Save**。
4. 等几十秒刷新，得到在线地址：`https://<你的GitHub用户名>.github.io/<仓库名>/`。浏览器打开能做题，网页端就成了。

### 第 4 步：上传 exe 和 apk，生成两个独立下载按钮

1. 仓库右侧点 **Releases → Draft a new release**。
2. **Choose a tag** 输入 `v1.0.0`（首次发布可直接回车创建标签），**Release title** 填 `刷题练习 v1.0.0`。
3. 在 **Attach binaries** 区域，把 `QuizApp-Windows-1.0.0.exe` 和 `QuizApp-Android-1.0.0.apk` 两个文件拖进去。
4. 点 **Publish release**。发布后这两个文件会各自显示独立的下载按钮，电脑用户下 exe、安卓用户下 apk，互不干扰。
5. 把 Release 页面地址复制下来。

### 第 5 步：把入口写进 README

回到仓库首页，点 `README.md` 右上角的铅笔图标，在「下载与使用」那张表里补上真实链接：

- 网页版那一行写上 Pages 地址；
- Windows 和 Android 两行链接到 Release 页面（或直接链接到对应附件）。

保存后，别人打开仓库首页，就能看到「电脑下 exe、手机下 apk、直接点网页」三个入口。

## 数据与隐私说明

- 自定义导入的题库、错题、收藏、练习记录、断点会话、主题与音效设置均保存在**使用者浏览器的 localStorage**，不会随代码仓库同步，也不会上传到任何服务器。
- 换设备、换浏览器或清理缓存前，请在「添加 / 导入题库 → 导出全部题库 ZIP」备份，再到新设备导入。
- AI 接口的 Key 仅存本机 localStorage，代码中不含任何硬编码密钥。Windows exe 与 Android APK 均内嵌本地 HTTP 服务，规避 `file://` 的存储与跨域限制；Windows 端还会放行远程接口的 CORS 响应头。
