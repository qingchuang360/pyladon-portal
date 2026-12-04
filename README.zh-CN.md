# pyladon-portal

[English](README.md) · **简体中文** · [Français](README.fr.md) · [Español](README.es.md)

[pyladon.com](https://pyladon.com) 的官网。纯静态：三个页面、一个样式表、一个脚本，
没有构建步骤，也没有任何 CDN 与统计脚本——断网双击 `index.html` 也能完整显示。

> **命名说明**：工程名最初写作 `pyladon-protal`，这里按正确拼写落成
> **`pyladon-portal`**。站内没有任何地方依赖这个名字，若确实想要 `protal`，
> 重命名目录与远程仓库即可。

## 页面

| 文件 | 内容 |
|---|---|
| `index.html` | 首页：定位、两条产品线、六项能力、三态判定、三步原理、行为特征、定价、FAQ |
| `guard.html` | 免费产品 **Pyladon Guard**：监测口径、20 项自检五组、行为特征算法、运行方式、明确不做什么 |
| `airlock.html` | 付费产品 **Pyladon Airlock**：为什么需要真隔离、四点设计、与 Guard 对照、适用边界、内测申请 |

## 本地预览

```bash
cd pyladon-portal
python -m http.server 8400 --bind 127.0.0.1
# 打开 http://127.0.0.1:8400
```

改完样式如果浏览器还显示旧的，是缓存问题，`Ctrl+F5` 强制刷新。
截图脚本里已显式关闭缓存（`Network.setCacheDisabled`），所以它不会遇到这个坑。

## 部署

任意静态托管，把本目录当作站点根：

- **Cloudflare Pages / Vercel / Netlify** —— 构建命令留空，输出目录填 `.`
- **Nginx** —— `root /var/www/pyladon-portal;`，并给 `.html` 配 `Cache-Control: no-cache`
- **域名** —— `pyladon.com`，`www` 301 到裸域

`assets/img/` 里是客户端实拍图（PNG），首屏图约 380 KB。在意首屏体积的话，
可以先转 WebP 再替换 `<img src>`，样式不用动。

## 设计约定

- 色板全部在 `assets/style.css` 顶部的 `:root` 里，与客户端同源：
  品牌 `#e85d75`、画布 `#f5f6f8`、正文 `#16181d`、边框 `#e6e8ec`
- 不引 Google Fonts：字体栈以 `system-ui` 开头，拉丁落到 Segoe UI、中文落到微软雅黑
- 图标全部内联 SVG（线宽 1.8–1.9），不用图标字体
- **图片必须写 `height:auto`**：`<img>` 上带 `width`/`height` 属性、CSS 又只设
  `width:100%` 时，浏览器会把图拉成竖条。这个坑踩过一次
- 移动端导航是右侧抽屉（`#mnav`）：`≤720px` 显示汉堡、隐藏顶栏 GitHub 图标与文字导航，
  抽屉里补齐产品页、首页各锚点、GitHub 与下载入口——**手机上能到的页面与桌面一致**。
  打开时锁定 body 滚动，点遮罩 / 关闭按钮 / 任一链接 / `Esc` 都收起，转屏到桌面宽度自动复位
- 产品页不要堆截图。目前首页用「自检 + 行为特征」，`guard.html` 用「实时监测」
  并注明「未开代理时不干预」

## 更新了却看不到？先看缓存

GitHub Pages 的缓存策略是固定的，改完推送不等于用户马上看到：

| 资源 | 响应头 | 含义 |
|---|---|---|
| HTML | `Cache-Control: max-age=600` | 浏览器 10 分钟内不重新请求 |
| CSS | `Cache-Control: max-age=14400` | **4 小时**，改样式最容易被卡住 |
| 图片 | 按 URL 缓存 | URL 不变就永远取旧的 |

`pyladon.com` 前面还叠了一层 Cloudflare 代理（`Server: cloudflare`），会再加一层边缘缓存。

**本项目的做法**：所有资源引用都带 `?v=<版本>`，改样式或换截图时跑一次

```bash
python scripts/version.py 0.11.0
```

它会把 `style.css`、`app.js`、`img/*.png` 的 `?v=` 统一更新，并改写页脚的
`build 2026-12-02 · v0.11.0`。URL 变了，浏览器与 CDN 都必须重新取，等于绕开缓存。

页脚那行构建标记还有个用处：**你自己能确认当前看到的是哪一版**。看不到它更新，
就是还没拿到新 HTML，按 `Ctrl+F5`（或手机端清站点数据）。

### 强制 HTTPS 开不起来的原因

GitHub Pages 的自定义域名证书由 GitHub 签发。如果 DNS 在 Cloudflare 且**代理开着**
（橙色云），GitHub 无法完成域名验证，`https_enforced` 就一直返回
`The certificate does not exist yet`。

两条路，二选一：

- **关掉 Cloudflare 代理**（灰云），让 `pyladon.com` 直接 CNAME 到
  `qingchuang360.github.io`，几分钟后 GitHub 自动签发证书，再去 Pages 设置勾 Enforce HTTPS
- **保留 Cloudflare 代理**，在 CF 后台开 `Always Use HTTPS`，并给 HTML 设
  `Cache-Control: max-age=0, must-revalidate` 的 Cache Rule

### 证书卡住时（实测有效）

关了代理、DNS 也正确（A 与 AAAA 都指向 185.199.108-111.153 / 2606:50c0:8000::153 一带），
证书仍然可能卡在验证，状态一直是 `https_certificate: null`，`https_enforced` 开不了。
实测等了 7 小时也没动静。

**解决办法：把 custom domain 移除，再重新绑定**，强制重走一遍验证。

```bash
# 1) 清空
curl -X PUT -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"cname":"","build_type":"legacy"}' \
  https://api.github.com/repos/<owner>/<repo>/pages
# 2) 等几秒再绑回
curl -X PUT -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"cname":"pyladon.com","build_type":"legacy"}' \
  https://api.github.com/repos/<owner>/<repo>/pages
# 3) 查状态，出现 approved 就能开 enforced
curl -X PUT -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"cname":"pyladon.com","https_enforced":true,"build_type":"legacy"}' \
  https://api.github.com/repos/<owner>/<repo>/pages
```

我们这一次是重新绑定后**立刻**变成 `approved`，10 秒内 HTTPS 就能打开了。

## 三个仓库的关系

| 仓库 | 对应 | 说明 |
|---|---|---|
| `pyladon-guard` | 免费产品 | 客户端本体（Python + Electron 壳），也是本站截图的来源 |
| `pyladon-airlock` | 付费产品 | 独立虚拟机隔离，内测中 |
| `pyladon-portal` | 官网 | 本目录，与上面两个无代码依赖 |

官网下载链接指向 `github.com/qingchuang360/pyladon-guard/releases/latest`，
Airlock 的内测入口是 `mailto:airlock@pyladon.com`——换成真实表单时只需改
`airlock.html#apply` 里的那个按钮。

## 截图更新

客户端 UI 改动后，重新截图并同步到 `assets/img/`：

```bash
# 在 pyladon-guard 目录下，客户端跑起来后
node scripts/shot_page.js "http://127.0.0.1:9939/_pyladon/app?t=<token>&still=1#/overview" \
  "../pyladon-portal/assets/img/app-overview.png" "" 1440 1000
```

`docs/shots/` 只放验收截图，不参与部署。

## 许可

站点内容 © 2026 Pyladon。截图展示的是 Pyladon 客户端界面。
