碎片灵感连接器 · 上手机部署说明
================================================

这个文件夹里的 7 个文件，就是 GitHub Pages 要托管的全部内容。
除了 README.txt 之外，其余 6 个必须原样上传，文件名不要改。

【一】建仓库
1. 浏览器打开 github.com，登录账号。
2. 右上角 + 号 → New repository。
3. Repository name 填：fragment-links
4. 可见性选 Public（免费账号的 Pages 只支持公开仓库）。
5. 不要勾 Add a README file，直接点绿色 Create repository。

【二】上传文件
1. 在空仓库页面点 "uploading an existing file" 链接（或 Add file → Upload files）。
2. 把本文件夹里的 7 个文件一起拖进虚线框：
      index.html
      manifest.json
      sw.js
      icon.svg
      icon-192.png
      icon-512.png
      .nojekyll
   注意：Windows 资源管理器默认隐藏以点开头的文件，
   看不到 .nojekyll 就在"查看"里勾上"隐藏的项目"。
3. 页面下方点绿色 Commit changes。

【三】开启 Pages
1. 仓库顶部 Settings。
2. 左侧栏找 Pages。
3. Build and deployment 下，Source 选 "Deploy from a branch"。
4. Branch 选 main，右侧目录选 / (root)，点 Save。
5. 等一到两分钟，刷新页面，顶部会出现网址：
      https://<GitHub用户名>.github.io/fragment-links/

【四】手机安装
1. 手机 Chrome 打开上面这个网址，保持联网，等页面完全出来。
2. 点右上角三个点 → "安装应用"或"添加到主屏幕"。
3. 图标进入桌面和应用抽屉，打开后没有地址栏。

【五】装完验四条
□ 写一条碎片，划掉后台进程再打开，内容还在
□ 点导入图片，相册能弹出来，图片能加进碎片
□ 导出 zip，文件出现在手机下载目录
□ 从别的 App 分享文字到"碎片灵感"，能直接进来（装了 WebAPK 才有）

【注意】
· 数据存在手机浏览器的 IndexedDB 里，绑在这个网址上。
  仓库改名或换账号，网址变了，旧数据就读不到。
  定期用"导出 zip"备份。
· 语义连接第一次使用需要联网下载模型（jsdelivr + Hugging Face），
  之后交给浏览器缓存。其余功能不依赖网络。
· 改了代码：本地跑 python build.py，重新上传 index.html 覆盖，提交即可。