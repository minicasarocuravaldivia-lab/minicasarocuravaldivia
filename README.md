# Minicasa Rocura — sitio web

Sitio simple en HTML/CSS/JS (sin frameworks) listo para publicar en **GitHub Pages**.

## Estructura

```
minicasa-rocura/
├── index.html      → Portada: detalles de la cabaña + video de bienvenida + galería
├── explora.html     → Panoramas cerca de Valdivia + mapa + "cómo llegar"
├── huespedes.html    → Sección con clave de acceso: reglas de la casa + WiFi
├── css/style.css
└── js/main.js
```

## 1. Cómo publicarlo en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `minicasa-rocura`).
2. Sube todos estos archivos y carpetas al repositorio (manteniendo la misma estructura).
3. En el repositorio, ve a **Settings → Pages**.
4. En "Branch", elige `main` (o `master`) y carpeta `/ (root)`. Guarda.
5. En un par de minutos tu sitio quedará disponible en algo como:
   `https://tu-usuario.github.io/minicasa-rocura/`

## 2. Cómo agregar tus fotos y videos

Los bloques marcados como "Foto 1", "Foto / video", etc. son **marcadores de posición** (placeholders), para que sepas exactamente dónde va cada imagen.

1. Crea una carpeta `img/` en el repositorio y sube ahí tus fotos (ej: `foto-cabana-1.jpg`, `isla-teja.jpg`).
2. En el HTML correspondiente (`index.html` o `explora.html`), busca el bloque:
   ```html
   <div class="media-placeholder wide"><span class="tag">Foto 1</span><small>foto-cabana-1.jpg</small></div>
   ```
   y reemplázalo por:
   ```html
   <img src="img/foto-cabana-1.jpg" alt="Descripción de la foto">
   ```
3. Para videos propios (no de Instagram), puedes usar la etiqueta `<video controls src="img/mi-video.mp4"></video>`.

## 3. Video de bienvenida desde Instagram

Para incrustar el video que ya tienes publicado en `@minicasarocura`:

1. Abre el post del video en Instagram (desde el navegador, no la app).
2. Haz clic en los tres puntos (⋯) → **Insertar (Embed)**.
3. Instagram te dará un bloque de código que empieza con `<blockquote class="instagram-media" ...>`.
4. En `index.html`, reemplaza el bloque:
   ```html
   <div class="media-placeholder">
     <span class="tag">Video de bienvenida</span>
     <small>Reemplaza este bloque...</small>
   </div>
   ```
   por el código que copiaste de Instagram, y agrega justo antes de `</body>` esta línea (una sola vez):
   ```html
   <script async src="//www.instagram.com/embed.js"></script>
   ```

## 4. Cambiar la clave de acceso de huéspedes

La clave está en `js/main.js`:
```js
const CLAVE_HUESPEDES = 'rocura2026';
```
Cámbiala por la que quieras usar y guarda el archivo.

**Importante — límite de seguridad:** este es un sitio estático público (GitHub Pages). Cualquier persona que revise el código fuente de la página puede ver esta clave. No es una barrera de seguridad real, solo evita que la sección de huéspedes aparezca a simple vista o en buscadores. **No pongas aquí información realmente sensible** (por ejemplo, no ideal para códigos de cerraduras electrónicas). Para la clave de WiFi y las reglas de la casa está bien, ya que de todas formas se las compartes a tus huéspedes.

Si más adelante quieres una protección real, lo ideal sería un formulario que consulte una clave en un servicio externo (por ejemplo, un pequeño backend o un servicio como Netlify Forms + función serverless), lo que ya no es 100% gratuito ni tan simple como GitHub Pages.

## 5. Completar reglas de la casa y WiFi

En `huespedes.html`, reemplaza:
- La lista `<ul class="reglas-list">` con las reglas reales.
- `NOMBRE_DE_TU_RED` y `CLAVE_DE_TU_WIFI` con los datos reales de tu router.

## 6. WhatsApp e Instagram

El número de WhatsApp (+56 9 7201 0367) y el usuario de Instagram (@minicasarocura) ya están enlazados en todo el sitio (botón flotante, sección de contacto y footer). Si cambian, búscalos con Ctrl+F en los archivos `.html` y reemplázalos.
