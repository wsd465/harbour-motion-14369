# 运行记录

Windows 10 x64 10.0.19045。全新临时目录，版本和原始输出如下。美元符号用于标注命令，方括号标注进程退出码。负控有意修改一项判据。

```text
$ node verify.cjs
win32 10.0.19045 x64 Python 3.11.9 Chrome 159.0.8154.113 Node v24.24.0 Playwright 1.62.1
viewport 1440 900 overflow=0
viewport 390 844 overflow=0
reference 14/14 PASS
negative 13/14 first mismatch 10 R3 injection dx
PASS consoleErrors=0 httpErrors=0 externalNetwork=blocked
[exit 0]

```

三个关键帧横向误差均为 0 px。第 60 帧注入 +4 px 后，左、中、右三区分别检出 0、646、0 个差异像素。

reference.json 记录实际状态、判据和逐项结论，negative.json 记录改错后的判定，均在 evidence/。
