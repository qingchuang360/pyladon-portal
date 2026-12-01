# pyladon-portal

**English** · [简体中文](README.zh-CN.md) · [Français](README.fr.md) · [Español](README.es.md)

The website for [pyladon.com](https://pyladon.com). Pure static: three pages, one
stylesheet, one script. No build step, no CDN, no tracking — opening `index.html`
directly from disk renders the whole site.

> **Naming note.** The repository was requested as `pyladon-protal` and is created
> as **`pyladon-portal`** (correct spelling). Nothing in the site depends on the
> name; renaming the directory and the remote is enough if you prefer `protal`.

## Pages

| File | Contents |
|---|---|
| `index.html` | Home: positioning, the two product lines, six capabilities, the three-verdict model, three-step mechanics, behaviour analytics, pricing, FAQ |
| `guard.html` | Free product **Pyladon Guard**: monitoring scope, 20 environment checks in five groups, token/rhythm methodology, how to run it, what it does not do |
| `airlock.html` | Paid product **Pyladon Airlock**: why real isolation is needed, four design points, comparison with Guard, when to use it, beta application |

## Local preview

```bash
cd pyladon-portal
python -m http.server 8400 --bind 127.0.0.1
# open http://127.0.0.1:8400
```

If the browser keeps showing old styles after an edit, it is caching — hard-reload
with `Ctrl+F5`. The screenshot script disables the cache explicitly
(`Network.setCacheDisabled`), which is why it never hits this.

## Deploy

Any static host; the directory itself is the site root:

- **Cloudflare Pages / Vercel / Netlify** — build command empty, output directory `.`
- **Nginx** — `root /var/www/pyladon-portal;` plus `Cache-Control: no-cache` for `.html`
- **Domain** — `pyladon.com`, with `www` 301-redirecting to the apex

Images in `assets/img/` are real screenshots (PNG); the hero image is about 380 KB.
Convert to WebP and swap the `<img src>` if you care about first paint — no CSS
changes required.

## Design notes

- All colours live in `:root` at the top of `assets/style.css`, shared with the
  desktop client: brand `#e85d75`, canvas `#f5f6f8`, ink `#16181d`, border `#e6e8ec`
- No Google Fonts: the stack starts with `system-ui`, lands on Segoe UI for Latin
  and Microsoft YaHei for Chinese
- Icons are inline SVG (stroke 1.8–1.9); no icon font
- **Every `<img>` needs `height:auto`.** With `width`/`height` attributes and a CSS
  rule that only sets `width:100%`, the browser stretches the image into a tall
  strip. This bit us once already
- Product pages should not be a wall of screenshots. Today the home page uses the
  environment-check and behaviour shots, while `guard.html` uses the live-monitor
  shot with the caption "no interception when no proxy is on"

## Repository layout

| Repository | Product | Notes |
|---|---|---|
| `pyladon-guard` | Free client | Python + Electron shell; source of the screenshots used here |
| `pyladon-airlock` | Paid product | Per-session VM isolation, in private beta |
| `pyladon-portal` | Website | This repository; no code dependency on the other two |

Download links point at `github.com/qingchuang360/pyladon-guard/releases/latest`. The Airlock
beta entry point is `mailto:airlock@pyladon.com`; wire it to a real form by
replacing the button in `airlock.html#apply`.

## Refreshing screenshots

After a client UI change, re-shoot and copy into `assets/img/`:

```bash
# from the pyladon-guard directory, with the client running
node scripts/shot_page.js "http://127.0.0.1:9939/_pyladon/app?t=<token>&still=1#/overview" \
  "../pyladon-portal/assets/img/app-overview.png" "" 1440 1000
```

`docs/shots/` holds acceptance screenshots only; it is not deployed.

## License

Site content © 2026 Pyladon. Screenshots depict the Pyladon client.
