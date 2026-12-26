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

Desde diciembre de 2026 la web ya no usa las maquetas de cada sector: en su lugar se enseñan capturas
de las aplicaciones (`public/capturas`). Los `.blend` se conservan por si hacen falta. En móvil y tableta
no se carga nada de 3D (`lib/lite.js`).

`components/three/Experience.jsx` carga los `.glb` en un único lienzo fijo detrás de la página.
Cada sección tiene un `div` vacío (ancla) donde se coloca su objeto 3D, así que el tamaño y la
posición los decide el CSS y funcionan igual en móvil. Las maquetas usan un material sin
iluminación: toda la luz y las sombras vienen del horneado de Blender.
