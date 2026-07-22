# Dashboard de Estabilidad Personal

App web personal para cerrar el día en calma: registrás tus hábitos y mirás tu **estabilidad**, no tu productividad. Un solo `index.html` (HTML/CSS/JS puro, sin frameworks, sin backend). Todo se guarda en el navegador (LocalStorage) y funciona offline.

## Instalar en el celular

1. Abrí la URL de la app en Chrome (Android) o Safari (iPhone).
2. Menú del navegador → **Agregar a la pantalla de inicio**.
3. Queda como app con icono propio, pantalla completa y offline.

## Privacidad

Tus registros viven **solo en tu dispositivo**. Este repositorio contiene únicamente el código; ningún dato personal se sube a ningún lado.

## Archivos

- `index.html` — toda la app.
- `manifest.webmanifest` — nombre, icono y modo standalone.
- `sw.js` — service worker (cache offline). Subí el número de `CACHE` cuando cambies algo, así el celular toma la versión nueva.
- `icon-*.png` — iconos.

## Personalizar

Dentro de la app, en **Ajustes → Personalizar hábitos**, podés ocultar, renombrar, borrar o agregar hábitos, y elegir con la ★ cuáles suman a tu estabilidad.
