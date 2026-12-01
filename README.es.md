# pyladon-portal

[English](README.md) · [简体中文](README.zh-CN.md) · [Français](README.fr.md) · **Español**

El sitio de [pyladon.com](https://pyladon.com). Completamente estático: tres páginas,
una hoja de estilos, un script. Sin paso de compilación, sin CDN, sin rastreadores:
abrir `index.html` desde el disco ya muestra el sitio completo.

> **Nota sobre el nombre.** El repositorio se pidió como `pyladon-protal` y se crea como
> **`pyladon-portal`** (ortografía correcta). Nada en el sitio depende del nombre:
> renombrar la carpeta y el remoto es suficiente si prefiere `protal`.

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: posicionamiento, las dos líneas de producto, seis capacidades, el modelo de tres veredictos, la mecánica en tres pasos, análisis de comportamiento, precios, preguntas frecuentes |
| `guard.html` | Producto gratuito **Pyladon Guard**: alcance de la monitorización, 20 comprobaciones en cinco grupos, método de tokens y ritmos, cómo ejecutarlo, lo que no hace |
| `airlock.html` | Producto de pago **Pyladon Airlock**: por qué hace falta aislamiento real, cuatro puntos de diseño, comparación con Guard, cuándo usarlo, solicitud de beta |

## Vista previa local

```bash
cd pyladon-portal
python -m http.server 8400 --bind 127.0.0.1
# abrir http://127.0.0.1:8400
```

Si el navegador sigue mostrando el estilo antiguo tras un cambio, es la caché:
recargue con `Ctrl+F5`. El script de capturas desactiva la caché explícitamente
(`Network.setCacheDisabled`), por eso nunca se ve afectado.

## Despliegue

Cualquier alojamiento estático; esta carpeta es la raíz del sitio:

- **Cloudflare Pages / Vercel / Netlify** — comando de build vacío, directorio de salida `.`
- **Nginx** — `root /var/www/pyladon-portal;` y `Cache-Control: no-cache` para los `.html`
- **Dominio** — `pyladon.com`, con `www` redirigido 301 al dominio raíz

Las imágenes de `assets/img/` son capturas reales (PNG); la de portada pesa unos 380 KB.
Conviértalas a WebP y sustituya el `<img src>` si le importa el primer pintado: no hace
falta tocar el CSS.

## Criterios de diseño

- Todos los colores están en `:root`, al inicio de `assets/style.css`, compartidos con el
  cliente de escritorio: marca `#e85d75`, lienzo `#f5f6f8`, tinta `#16181d`, borde `#e6e8ec`
- Sin Google Fonts: la pila empieza en `system-ui` y acaba en Segoe UI para latín y
  Microsoft YaHei para chino
- Iconos en SVG en línea (grosor 1,8–1,9); ninguna fuente de iconos
- **Toda `<img>` necesita `height:auto`.** Con atributos `width`/`height` y una regla CSS
  que solo fija `width:100%`, el navegador estira la imagen en una franja vertical.
  Ya nos pasó una vez
- Las páginas de producto no deben ser un muro de capturas. Hoy la portada usa las de
  «comprobación de entorno» y «comportamiento», mientras que `guard.html` usa la de
  monitorización en vivo con la leyenda «sin proxy no se intercepta nada»

## Los tres repositorios

| Repositorio | Producto | Notas |
|---|---|---|
| `pyladon-guard` | Cliente gratuito | Python + capa Electron; origen de las capturas usadas aquí |
| `pyladon-airlock` | Producto de pago | Aislamiento por máquina virtual, beta privada |
| `pyladon-portal` | Sitio web | Este repositorio; sin dependencias de código con los otros dos |

Los enlaces de descarga apuntan a `github.com/qingchuang360/pyladon-guard/releases/latest`.
La entrada de la beta de Airlock es `mailto:airlock@pyladon.com`; sustituya el botón en
`airlock.html#apply` para conectar un formulario real.

## Actualizar las capturas

Tras un cambio en la interfaz del cliente, vuelva a capturar y copie en `assets/img/`:

```bash
# desde la carpeta pyladon-guard, con el cliente en marcha
node scripts/shot_page.js "http://127.0.0.1:9939/_pyladon/app?t=<token>&still=1#/overview" \
  "../pyladon-portal/assets/img/app-overview.png" "" 1440 1000
```

`docs/shots/` solo contiene capturas de aceptación; no se despliega.

## Licencia

Contenido del sitio © 2026 Pyladon. Las capturas muestran la interfaz del cliente Pyladon.
