<h1 align="center"><img src="dist/logo.svg" width="350" alt="El asador"></h1>

<p align="center"><strong>Nico quiere el bife a punto. Sol, el chorizo dorado. Y el fuego es uno solo.</strong><br>
Cuidá las brasas y serví los 36 platos de los cinco niveles antes de que los invitados pierdan la paciencia.</p>

<p align="center">
  <a href="https://github.com/valentin-ratti/el-asador/archive/refs/heads/main.zip"><strong>Descargar el juego en ZIP</strong></a>
  · <a href="index.html">Archivo único</a>
  · <a href="#controles">Controles</a>
  · <a href="#niveles">Niveles</a>
  · <a href="#supervivencia">Supervivencia</a>
  · <a href="#desarrollo">Desarrollo</a>
</p>

## Cómo jugar

1. [Descargá el ZIP](https://github.com/valentin-ratti/el-asador/archive/refs/heads/main.zip), descomprimilo y abrí con doble clic el **`index.html` de la carpeta principal**. Podés llevarte ese archivo solo y jugar sin conexión.
2. Elegí **Jugar**. Antes de prender el fuego, leé qué pidió cada invitado. La barra finita debajo del pedido muestra cuánta **paciencia** le queda.
3. Tocá **Prender fuego**. La aguja blanca debajo de cada corte marca la **cocción**. Cuando entre en la zona verde, tocá el corte para **dar vuelta**.
4. La aguja vuelve al comienzo. Esperá que entre otra vez en el verde y tocá el mismo corte para **servir**. Si acertás cerca de la línea punteada del centro en ambos lados, el plato sale perfecto.

Para bajar únicamente el juego, abrí [index.html](index.html) en GitHub, elegí **Download raw file** y abrí la copia descargada con tu navegador.

## Tu primer asado

| 1 · Leé los pedidos | 2 · Dales la vuelta | 3 · Serví el bife |
| :---: | :---: | :---: |
| ![Nico pide un bife a punto y Sol un chorizo dorado. Las dos barras de paciencia están llenas.](media/pedidos.jpg) | ![Las dos agujas entraron en la zona verde. La del chorizo ya pasó el centro y la del bife está por llegar.](media/vuelta.jpg) | ![El bife de Nico está para servir. A la derecha, la tira de asado de Rolo todavía necesita más tiempo.](media/servir.jpg) |
| Los cortes se cocinan a ritmos distintos. Mirá las dos agujas. | En esta partida conviene tocar primero el chorizo y enseguida el bife. | La aguja del bife está en el centro. A la tira de asado todavía le falta para la primera vuelta. |

**Si se te juntan dos pedidos**, bajá el fuego para ganar precisión. Cuando aparezca **¡Apurate!**, subilo y vigilá también los demás cortes. El cambio afecta a toda la parrilla y la paciencia de los invitados sigue corriendo.

## Controles

| Acción | Mouse o pantalla táctil | Teclado |
| --- | --- | --- |
| Prender el fuego | Tocá **Prender fuego**. | Barra espaciadora o **S** |
| Dar vuelta o servir | Tocá el corte o el botón que tiene debajo. | **1**, **2**, **3** o **4** según el puesto |
| Fuego bajo | Tocá **Bajo**. | **A** |
| Fuego medio | Tocá **Medio**. | **S** |
| Fuego fuerte | Tocá **Fuerte**. | **D** |
| Pausar y seguir | Tocá pausa y después **Seguir**. | **P** o **Esc** |
| Activar o silenciar el sonido | Tocá el parlante. | **M** |

Los puestos se cuentan de izquierda a derecha. Si aparecen en dos filas, empezá por la de arriba. Con el fuego apagado, tocar un corte también enciende la parrilla.

## Niveles

Cada partida empieza con **tres vidas**. Si se quema un corte o se agota la paciencia de un invitado, perdés una vida y se corta la racha. En El patio podés practicar sin que un toque anticipado le quite paciencia al invitado. Desde el segundo nivel, adelantarte le resta 0,87 segundos de espera.

| Nivel | Platos para ganar | Puestos | Qué conviene practicar |
| --- | ---: | ---: | --- |
| 1 · El patio | 3 | 2 | Dar vuelta y servir. Al bife y al chorizo les sigue la tira de asado. |
| 2 · La terraza | 5 | 2 | Distinguir los puntos de cada pedido. Aparece el pollo y se achica la zona verde. |
| 3 · El quincho | 7 | 3 | Reconocer el primer pedido urgente y subir el fuego a tiempo. |
| 4 · La peña | 9 | 4 | Seguir cuatro agujas sin perder de vista las barras de paciencia. |
| 5 · La final | 12 | 4 | Anticipar los pedidos urgentes y sostener la racha con menos margen para reaccionar. |

**Jugar** abre el último nivel habilitado. Desde **Niveles** podés volver a los anteriores. Los invitados piden bife y tira de asado jugosos, a punto o cocidos. Para el chorizo y el pollo piden dorado o crocante.

## Puntaje

| Acción | Premio |
| --- | ---: |
| Servir un plato | 100 puntos |
| Acertar cerca del centro del verde | 25 puntos por lado |
| Encadenar platos sin perder una vida | 10 puntos extra en el segundo, 20 en el tercero y así hasta 50 por plato |
| Servir un pedido urgente | 30 puntos extra |

En **El patio**, tres platos perfectos seguidos valen **480 puntos**. El primero suma 150, el segundo 160 y el tercero 170. Si solo acertás el centro en cuatro de los seis toques, los mismos tres platos en racha suman **430 puntos**.

## Supervivencia

Está disponible desde la portada. Empezás con dos puestos y pedidos al azar. Cuando servís el segundo plato se abre el tercer puesto. Al servir el sexto, se abre el cuarto. Con cada plato aumenta la velocidad de cocción y se achica la zona verde hasta llegar a la dificultad máxima.

El objetivo es servir tantos platos como puedas antes de perder las tres vidas. El navegador guarda los niveles habilitados, los mejores puntajes, la marca de platos y la preferencia de sonido si permite el almacenamiento local. Si copiás el juego a otro equipo, el progreso queda en el navegador original.

## Desarrollo

El juego usa HTML, CSS, JavaScript, Canvas 2D y Web Audio. Los sonidos de la parrilla y los avisos se generan en el navegador. Para jugar alcanza con el archivo de la raíz. Para modificar el juego, trabajá sobre [dist/](dist/) y después regenerá la versión sin conexión.

| Archivo | Contenido |
| --- | --- |
| [dist/asado.mjs](dist/asado.mjs) | Cortes, puntos de cocción, velocidad del fuego, pedidos, vidas y puntajes |
| [dist/parrilla.mjs](dist/parrilla.mjs) | Parrilla, cortes, brasas, humo y animación de cada vuelta |
| [dist/app.mjs](dist/app.mjs) | Controles, pedidos en pantalla, efectos de sonido y guardado local |
| [dist/index.html](dist/index.html) y [dist/style.css](dist/style.css) | Estructura y diseño adaptable de la versión web |
| [art/README.md](art/README.md) | Modelos y pasos para regenerar los gráficos con Blender |
| [tools/build.cjs](tools/build.cjs) | Generación del HTML autónomo |
| [tests/](tests/) | Pruebas de niveles, puntaje, rachas y recursos integrados |

### Probar la versión web

Con Python 3 instalado, ejecutá este comando desde la carpeta principal y abrí [http://127.0.0.1:8000/](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

En Windows también podés usar `py`. En Linux y macOS, `python3`. Para detener el servidor usá `Ctrl+C`.

### Regenerar el archivo único y ejecutar las pruebas

Para este paso necesitás Node.js 20.9 o posterior y npm. Ejecutá los comandos desde la raíz del repositorio.

```sh
npm install
npm run build
npm test
npm run check
```

Las pruebas recorren los cinco niveles y simulan seis partidas de 100 platos en Supervivencia. También verifican las tres intensidades del fuego, la paciencia, la pérdida de vidas, los pedidos urgentes y los ejemplos de 430 y 480 puntos. El último comando comprueba que el HTML coincida con las fuentes y contenga los siete recursos gráficos y tipográficos.

### Publicación opcional en GitHub Pages

En **Settings → Pages**, elegí **Deploy from a branch**, seleccioná la rama **main** y la carpeta **/ (root)** y guardá los cambios. Para otro servidor estático, podés publicar el HTML de la raíz o el contenido de `dist/` con todas sus subcarpetas.

La tipografía Poppins se distribuye con su [licencia SIL Open Font License 1.1](dist/fonts/OFL.txt).
