#!/usr/bin/env python3
"""更新站点版本号：资源 URL 的 ?v= 与页脚构建标记。

用法：
    python scripts/version.py 0.11.0            # 用当天日期作为 build
    python scripts/version.py 0.11.0 2026-12-03

为什么要做这件事：GitHub Pages 给 HTML 的缓存是 max-age=600，CSS 是 14400（4 小时），
图片则是按 URL 缓存、永不失效。改了 CSS 或换了截图，如果 URL 不变，用户看不到变化。
把版本号挂到 URL 上，等于换了一个新资源，浏览器与 CDN 都会重新取。
"""
from __future__ import annotations

import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ("index.html", "guard.html", "airlock.html")
ASSET = re.compile(r'(assets/[\w./-]+\.(?:css|js|png|jpg|jpeg|svg|webp))(?:\?v=[\w.\-]+)?')


def main() -> int:
    if len(sys.argv) < 2:
        print("用法: python scripts/version.py <version> [build-date]")
        return 2
    ver = sys.argv[1].lstrip("v")
    build = sys.argv[2] if len(sys.argv) > 2 else date.today().isoformat()

    for name in PAGES:
        p = ROOT / name
        s = p.read_text(encoding="utf-8")
        s = ASSET.sub(lambda m: f"{m.group(1)}?v={ver}", s)
        s = re.sub(r'<span class="site-ver">[^<]*</span>',
                   f'<span class="site-ver">build {build} · v{ver}</span>', s)
        p.write_text(s, encoding="utf-8")
        print(f"{name}: {s.count('?v=' + ver)} 个资源引用 -> v{ver}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
