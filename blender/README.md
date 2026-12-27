# Modelos 3D de la web (Blender)

Todo lo 3D de la home sale de estos scripts de Blender. No hay modelos hechos a mano:
cada pieza se genera por código, así que se puede cambiar un color o una medida y volver a exportar.

| Script | Qué genera | Archivos en `public/3d/` |
| --- | --- | --- |
| `logo.py` | El símbolo de XTech en 3D a partir del vector oficial (`lib/logo-pieces.js`): cuatro piezas extruidas y biseladas, cada una con su origen para animarlas por separado. También el render de respaldo. | `logo.glb`, `hero-render.webp` |
| `props.py` | Los objetos del "caos" de la portada (notas, papeles, tiques, móvil, mensajes, sobres, monedas) y los iconos de los cinco servicios. | `props.glb`, `icons.glb` |
| `dioramas.py` | Las maquetas de cada sector (hotel, clínica, restaurante, apartamentos) con la luz del atardecer horneada en una textura con Cycles. | `<sector>.glb` + `<sector>.jpg` |

## Regenerar

```bash
pip install bpy            # o ejecutar con el Python que trae Blender 4.2+
python blender/build_all.py
```

- `MODE=preview python blender/dioramas.py hotel` hace un render rápido de comprobación sin hornear.
- `RES=2048 SAMPLES=48` controlan el tamaño y la calidad del horneado.
- Los `.blend` que se guardan junto a los scripts se pueden abrir en Blender para revisar la escena.

## Cómo se usan en la web

La portada tiene dos versiones (`lib/lite.js`):

- **Ordenador**: la escena se dibuja en vivo. Las maquetas y el móvil que enseña cada programa están en
  `lib/stage3d.js`, y las pantallas en `public/3d/pantallas` (capturas con datos de ejemplo).
- **Móvil y tableta**: no se carga nada de 3D. Son esas mismas escenas grabadas en vídeo (`public/video`).
  Si se cambia `lib/stage3d.js`, una maqueta o una pantalla, hay que volver a grabarlas con
  `node scripts/video/grabar.mjs` (en la cabecera del archivo está cómo).

`components/three/Experience.jsx` carga los `.glb` en un único lienzo fijo detrás de la página.
El logo y los iconos se colocan sobre un `div` vacío (ancla), así que su tamaño y su posición los
decide el CSS. Las maquetas usan un material sin
iluminación: toda la luz y las sombras vienen del horneado de Blender.
