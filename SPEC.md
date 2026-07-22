# Dashboard de Estabilidad Personal — spec

Proyecto personal de Axel. App web de un solo archivo para cerrar el día, registrar hábitos y ver que, aunque el día sea imperfecto, el camino sigue. Mide estabilidad, no productividad.

## Terminado =
- `index.html` abre directo (doble click), funciona offline, guarda todo en LocalStorage.
- Dark glass lavanda, 5 pestañas, responsive PC/tablet/celu.
- El % de estabilidad se calcula solo con bienestar; el ruido resta; trabajo y marketing no presionan.
- Historial por día: calendario pintado, gráficos y rachas salen de los días guardados.

## Decisiones
- Stack: HTML+CSS+JS puro, cero frameworks, cero red. Gráficos y partículas a mano (SVG/canvas).
- Paleta lavanda + carbón: `#0C0B10` fondo, `#16141D` vidrio, `#9B8FC7` lavanda, `#C7B8E0` malva, `#ECE9F2` texto. Estados del calendario en verde/ámbar/naranja/rojo apagados.
- Navegación por pestañas: Hoy · Calendario · Gráficos · Rachas · Config.
- Score: base = hábitos de bienestar tildados / 13. Restan ruido (IG/YT/Kick por tramo, porno, sobrepensamiento). Trabajo y marketing se registran pero no puntúan.

## Arquitectura
- Un array `SCHEMA` describe todas las secciones e ítems (tipo, si suma/resta/es neutro). Render, guardado y score derivan de ahí. Agregar un hábito = una línea.
- Módulos en un IIFE: `Store` (LocalStorage), `Score`, `Charts` (SVG), render por pestaña, `Particles`, router.
- Datos: `estabilidad_v1` = { config, dias: { "YYYY-MM-DD": {...} } }.

## Rachas (mapeo)
leyendo=leí · corriendo=corrí · trabajo profundo=tarea importante · mente=medité · pocas redes=IG+YT+Kick ≤30min · promedio sueño (slider) · promedio estabilidad semanal.
