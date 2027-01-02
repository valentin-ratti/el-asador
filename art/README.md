# Gráficos de El asador

El juego ya incluye los gráficos de la versión publicada en [dist/art/](../dist/art/). Estos pasos sirven para modificar los modelos y volver a generar las imágenes. Usá Blender 4.3, Node.js 20.9 o posterior y npm.

| Script | Resultado |
| --- | --- |
| [cortes.py](cortes.py) | [cortes.webp](../dist/art/cortes.webp) contiene las imágenes de los cuatro cortes y sus estados de cocción. |
| [quincho.py](quincho.py) | [quincho.webp](../dist/art/quincho.webp) reúne los objetos de la mesa y la parrilla. |
| [ronda_gente.py](ronda_gente.py) | [amigos.webp](../dist/art/amigos.webp) reúne a los ocho invitados en dos expresiones. Los personajes se comparten con *El rey del mate*. |
| [logo.cjs](logo.cjs) | Genera el [logo](../dist/logo.svg) y el [ícono](../dist/icon.svg) en SVG. |

## Regenerar las imágenes

Ejecutá desde la **raíz del repositorio** para que Blender encuentre [studio.py](studio.py) y [tools3d.py](tools3d.py).

```sh
npm install
blender --background --python art/cortes.py
blender --background --python art/quincho.py
blender --background --python art/ronda_gente.py
npm run art
```

Blender genera tres PNG intermedios en `art/`. El comando `npm run art` ejecuta [encode.cjs](encode.cjs) para convertirlos a WebP con Sharp y vuelve a generar los dos SVG. Los PNG se excluyen de Git. Al volver a renderizar puede haber pequeñas diferencias de color.

Si cambiaste únicamente los cortes, ejecutá el render de `cortes.py` y después `node art/encode.cjs cortes`. Para regenerar solo el logo y el ícono, ejecutá `node art/logo.cjs`.

## Actualizar el HTML para jugar sin conexión

Después de cambiar los gráficos, ejecutá estos comandos para incluirlos en el archivo único y verificar el resultado.

```sh
npm run build
npm test
npm run check
```
