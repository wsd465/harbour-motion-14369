# 轮渡换乘指示 · 差异报告

动效复刻｜参考设计复刻 · 中等　·　v1.0.0

轮渡站准备把换乘指示搬到候船厅网页。请参照三张独立的矢量定稿，在网页重新绘制航线、三站、船标和离场遮罩。换乘时当前站名跟随船标，播放器可同一帧往返。

![运行画面](evidence/start-1440.png)

## 运行

静态成品，无需编译。用 Python 3.11.9 和桌面 Chrome 159 在本目录运行 `python -m http.server 8080 --bind 127.0.0.1`。浏览器打开 http://127.0.0.1:8080/reference/ 。这是取回工程后的本地运行方法，所有运行资源均随仓库提供。打开 /tests/ 点击“运行全部”，可导出实测 JSON。勾选故意改错时应出现首个不符项。

可选的整套浏览器复测使用 Node.js 24.24.0、Playwright 1.62.1 及本机 Chrome，先结束手动服务。独立环境可运行 `npm install --no-save --package-lock=false playwright@1.62.1`，在副本内运行 `node verify.cjs`。脚本调用 PATH 上的 python，也可通过 PYTHON 环境变量指定解释器。使用空浏览器上下文、拦截外网请求、启动回环服务，重写 evidence 中的截图和报告。端口占用需先释放，避免加载其他项目。

## 材料分发

题面为 brief/task.md 和 brief/revision.md，输入在 inputs/，字段和边界见 inputs/guide.md。评测方保留 reference/、tests/、evidence/ 和 rubric/criteria.csv。

## 复验

三个关键帧横向误差均为 0 px。第 60 帧注入 +4 px 后，左、中、右三区分别检出 0、646、0 个差异像素。 原始输出见 CHECK.md。各项按是或否判定，任何必测项未达标都须复核。授权和来源见仓库根目录 SOURCES.md。
