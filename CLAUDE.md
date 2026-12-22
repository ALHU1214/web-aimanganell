# Instrucciones para Claude Code — AI MANGANELL web

## Antes de tocar nada: `git pull`

Al empezar cualquier sesión de trabajo en este repo, haz `git pull`
**antes** de hacer ningún cambio, incluso si la sesión anterior
terminó con el repo sincronizado.

**Por qué:** el workflow de n8n publica posts nuevos commiteando
directamente a GitHub por su API — sin pasar por esta copia del repo.
(n8n corre en local, en el PC del usuario: solo publica mientras está
encendido. Aun así sus commits no llegan a esta carpeta sin un pull.)
Cuando eso pasa,
GitHub Actions genera `blog/<slug>/`, `blog/index.html`,
`sitemap.xml`, `robots.txt` y `blog/rss.xml`, y los commitea de
vuelta automáticamente. La copia local se queda desactualizada sola,
sin que nadie la toque a mano. Trabajar sobre un repo obsoleto puede
sobrescribir posts ya publicados o provocar conflictos al hacer push
(ya ha pasado).

## CSS y JS: se editan en `src/`, nunca en `styles.css` ni `main.js`

`styles.css` y `main.js` los genera `npm run build` desde `src/styles/`
y `src/*.ts`. Cualquier cambio hecho directamente en ellos se pierde en
el siguiente build.

**Por qué:** en septiembre de 2026, tras migrar a `src/`, se siguió
editando `styles.css` a mano. Al fusionar, el archivo acabó con dos copias
del CSS (la compilada y la antigua) que se pisaban entre sí: 157 KB en vez
de 57, y un arreglo de colores de los desplegables anulado en producción.

Flujo: editar en `src/` → `npm run build` → comprobar en local →
commit de `src/` **y** de `styles.css`/`main.js` (Pages no compila nada).

## Publicación: dos trabajos en `deploy.yml` (7-dic-2026)

`Deploy Pages` prepara la copia en un trabajo (`construir`) y la publica en
otro (`deploy`), como recomienda GitHub. Con los dos pasos juntos, el 7-dic
falló tres veces seguidas: deploy-pages buscaba la copia antes de que GitHub
la registrara («No artifacts named github-pages»). No volver a juntarlos. Si
un despliegue falla así, no repetir el mismo (sale «Multiple artifacts»):
lanzar uno nuevo con `gh workflow run deploy.yml --ref master`.

## Si el pull trae cambios en posts o archivos generados, avisa

Si el `git pull` trae cambios en `blog/posts/`, o en cualquier
archivo generado (`blog/<slug>/`, `blog/index.html`, `sitemap.xml`,
`robots.txt`, `blog/rss.xml`), **avisa antes de continuar** con lo
que se te haya pedido. Suele significar que n8n publicó un post
nuevo (o editó uno existente) desde la última sesión, y conviene
tenerlo en cuenta antes de seguir.

## Página `/diseno-web/` (portfolio; antes `/trabajos/`)

*Creada el 15-nov-2026 en `/trabajos/`.* Es el portfolio que Álvaro enseña con
un QR en las visitas a puerta fría. **19-nov-2026 (Álvaro): la dirección pasa a
`/diseno-web/`** (sin ñ: en una URL saldría `dise%C3%B1o`). El QR no estaba
impreso (Álvaro): se rehízo apuntando a `https://aimanganell.com/diseno-web/`
(`../departamentos/revenue/portfolio-trabajos/qr-diseno-web-movil.png` y
`qr-diseno-web.svg`). **`trabajos/index.html` se queda como desvío** a
`/diseno-web/` (meta refresh + `location.replace`, `noindex` y canónica a la
nueva), porque Google tenía `/trabajos/` indexada y alguien puede tenerla
guardada: no borrarlo. Las carpetas y nombres internos (`assets/trabajos/`,
`trabajos.css`, `trabajos.ts`, clases `tr-`) no cambian: no se ven.

- **Desde el 18-nov-2026 sale en el menú**, entre AI & CYBER AMG™ y BLOG, en
  todas las páginas y en las dos plantillas del blog de `scripts/`. **Desde el
  19-nov se llama «DISEÑO WEB»** (antes «TRABAJOS»): dice qué ofreces y le da a
  Google un enlace con la palabra clave desde cada página. El menú enlaza a
  `/diseno-web/`. Los tres enlaces de cada proyecto dicen «Ver la web».
- **H1 (22-nov-2026, Keyword Planner: «diseño web tenerife» y «páginas web en
  tenerife», 100-1.000 al mes y competencia baja):** la frase pequeña de
  arriba, `h1.p2-kicker.tr-kicker`: «Diseño web en Tenerife y Canarias». «No
  te lo contamos. Te lo enseñamos.» sigue igual pero es un `<p class="tr-titulo">`.
  Título: «Diseño web en Tenerife: páginas web para empresas - AI MANGANELL».
- **Desde el 19-nov-2026 está indexada** (Álvaro): sin `noindex`, en el sitemap
  (`STATIC_PAGES` de `scripts/build-blog.js`) y en `llms.txt`. Es la página para
  las búsquedas de **diseño y desarrollo web en Tenerife y Canarias**: título
  «Diseño web en Tenerife: páginas web para empresas - AI MANGANELL»; las palabras «diseño y desarrollo web» van en la
  entradilla, el texto del cierre, los `alt` y el JSON-LD (`CollectionPage` +
  `Service`). Ojo: al estar indexada, quien busque «El Libanés» puede dar con ella.
  También dice que posicionamos en IA (19-nov-2026, Álvaro), con palabras de cliente:
  «que te encuentren en Google (SEO) y también cuando alguien le pregunta a ChatGPT,
  Gemini o Perplexity por un negocio como el tuyo (posicionamiento en IA)». En ELNUBA,
  «Posicionamiento en Google y en IA» (vendido como «Google y ChatGPT»).
- **Aspecto (19-nov-2026, Álvaro): «que no sean dos estilos distintos»: sigue las
  reglas de la página de AI & Cyber AMG™.** Todo en Poppins y nada en mayúsculas.
  Título y cierre, centrados y grandes, como el manifiesto de consultoría
  («Primero claridad, después IA.»: 700, blanco y la parte azul en su línea).
  Nombres de cada proyecto, como sus títulos de sección (`.sec-title`: 500).
  Si se cambia el estilo de consultoría, cambiar también este. **Nada de etiquetas pequeñas (Trabajos · Tenerife, El siguiente),
  ni estados (Cliente, En desarrollo, Propuesta), ni la línea de sector bajo cada
  nombre.** En el índice, el símbolo de cada cliente (huella, lápiz, cedro) en
  lugar de los números pequeños 01-03 («se nota IA»). **Los números grandes de
  contorno al lado del logo SÍ le gustan: no quitarlos** (se quitaron por error
  el 19-nov y se volvieron a poner).
- Con cinco enlaces, entre 761 y 960 px el menú va a 14 px (`src/styles/nav.css`).
  Si se añade otro enlace, volver a medir de 700 a 1920 px.
- **El índice de arriba va con botones, no con enlaces `#slug` (20-nov-2026,
  Álvaro):** con anclas, Google sacaba «Salomn Tenerife» (`/diseno-web/#salomn`)
  como enlace aparte debajo de AI MANGANELL al buscar la marca, y Álvaro no
  quiere a los clientes ahí. Cada botón lleva `data-ir="<slug>"`, cada
  `<article>` `data-proyecto="<slug>"` (sin `id`) y los mueve
  `initIndiceTrabajos` (`src/modules/trabajos.ts`), que también lleva a su
  proyecto a quien entre con un enlace antiguo con `#slug`. **No volver a
  poner `href="#…"` ni `id` en los proyectos.** Sin `noindex`: la página sigue
  indexada.
- **Sin scroll obligatorio: la web se recorre por dentro de su recuadro
  (10-dic-2026, Álvaro: «quita el scroll obligatorio… si tienes el ratón
  encima, que scrollee dentro de la web; si lo tienes por fuera, que scrollee
  normal, y a la vez el formato PC y el de móvil»).** Sustituye al modo
  «quieto» del 20-nov (cada proyecto fijo y centrado mientras la página hacía
  pasar su web, con su capa de fondo `.tr-fondo` y partículas en pausa), que se
  quitó entero. Ahora cada `.tr-marco` tiene su propio scroll, sin barra a la
  vista (`trabajos.css`, «capturas»): en el ordenador, con el ratón encima, la
  rueda baja la web; con el ratón fuera, baja la página; al llegar al final de
  la web, el siguiente giro sigue con la página. La de PC y la de móvil bajan a
  la vez: `initTrabajos` (`trabajos.ts`) hace que la que mueves arrastre a la
  otra en la misma proporción. En el móvil, el recuadro mide lo que se ve
  (antes era 900 px más alto para que la web pasara sola) y se recorre con el
  dedo encima (esto último cambió el mismo día: ver «vista previa que baja
  sola»). Probado en Chrome y WebKit (rueda dentro y fuera, final de la web). El `<div class="tr-escena">` se queda: es la rejilla
  de cada proyecto; al añadir uno, copiarlo también.
- **Borde azul en los dos recuadros (10-dic-2026, Álvaro):** al pasar el ratón
  por el visor se ponen en azul el de PC y el de móvil. El aro de 6 px del
  móvil es opaco (`#06161d`) para que, donde tapa al PC, no asome el borde
  azul del PC por debajo.
- **Añadir un proyecto:** `python scripts/capturas-trabajos.py <slug> <url>`
  saca las dos capturas a `assets/trabajos/`; luego se copia un `<article>`
  de `diseno-web/index.html`, se cambian textos, enlaces e imágenes y se añade
  al índice de arriba. Las instrucciones están también en un comentario del HTML.
  **Desde el 7-dic-2026 el script no carga los contadores de visitas** (Cloudflare,
  Google Analytics, Clarity): rehacer capturas no infla las visitas del cliente.
- **Orden de los proyectos (9-dic-2026, Álvaro):** 01 ELNUBA, 02 Cristian Noda,
  03 Salomn, 04 El Libanés. Lo mismo en el índice de arriba, en los números
  grandes y en el `ItemList` del JSON-LD. Con cuatro no lleva desplegable de
  «ver más» (Álvaro lo dejó a criterio de Claude): el índice de arriba ya deja
  saltar a cada uno. Si llega un quinto, valorar esconder los últimos tras un
  botón «Ver más trabajos».
- **Cristian Noda (9-dic-2026):** proyecto de Doble M que llevó Marco,
  publicado en `https://cristiannoda.com/` el 4-dic. El trato con Cristian
  permite enseñarlo como trabajo propio. Lo que pone la descripción sale del
  Estado del proyecto en Equipo compartido (web, Search Console y Bing, ficha
  de Google creada). Su logo (`logo-cristian-noda.svg`) no sale de
  `logos-trabajos.py`: es su propio SVG (`cristiannoda.com/img/logo-noda.svg`)
  con todo en nuestro azul y sin el fondo negro; se usa también como símbolo
  del índice.
- **Posicionamiento en Google y en IA (10-dic-2026, Álvaro):** también en
  Salomn y en Cristian Noda (etiqueta, texto y JSON-LD). De Salomn, Álvaro dice
  que salen de los primeros al buscar comida africana, pero **no se pone así**
  (ni puesto ni cifra): la descripción dice para qué se hizo («para que salgan
  cuando alguien busca comida africana en Tenerife, en Google y en ChatGPT»).
- **ELNUBA (7-dic-2026, Álvaro):** enlaza a `https://elnuba.com/` (dominio
  principal desde el 13-dic; antes `.es`, que ahora redirige). Sus capturas se
  rehicieron el 7-dic **sin la franja amarilla del
  horario especial** («que no se vea… como si no hubiese aviso»): el script la
  quita con `OCULTAR` (selectores por proyecto), así que sale igual al rehacerlas.
- Sin etiqueta de estado, la descripción dice lo que es cada uno (por ejemplo,
  El Libanés: «la diseñamos por iniciativa propia, sin encargo»). Nunca
  presentar una propuesta como cliente ni poner resultados o cifras que el
  cliente no haya dicho.
- Estilos en `src/styles/trabajos.css`; el scroll a la vez de las dos
  capturas, en `src/modules/trabajos.ts`.
- **En el móvil, vista previa que baja sola (10-dic-2026, Álvaro: el recuadro
  a todo el ancho que se recorría con el dedo «queda tosco», «demasiado bruto
  poner la página tal cual, súper grande»):** la misma composición que en el
  ordenador, en pequeño (PC detrás, móvil delante), y la web baja sola despacio
  y vuelve a subir, las dos a la vez, solo mientras está en pantalla
  (`initVistaPrevia`, `trabajos.ts`; con «reducir movimiento», quieta). En el
  móvil los marcos no tienen scroll: el dedo siempre baja la página y al tocar
  se abre la web. Sustituye al recuadro a todo el ancho con la captura
  `<slug>-recuadro` (19-nov), que ya no se usa en el HTML; el script la sigue
  sacando por si se vuelve atrás. No poner el recuadro con forma de móvil
  (se probó el 19-nov y no era lo que quería).
- **Capturas rehechas el 16-dic-2026 (Álvaro: «actualiza salomn… y elnuba»):** Salomn ya con «Reservar», idiomas y logo verde (su carta es algo más larga: 1200 × 2084 y 780 × 4092, puestos en el HTML). **21-dic-2026 (Álvaro: «la vista previa de Salomn está corrida a la derecha»):** su foto de ordenador se saca con ventana de 1200 px en vez de 1440 (`ANCHO_ESCRITORIO` en `scripts/capturas-trabajos.py`): a 1440 su carta dejaba 184 px negros a cada lado y el móvil de delante tapaba el precio y la tercera columna; ELNUBA con «Mayorista de papelería en Tenerife» y el móvil compacto. Mirado en Chrome y WebKit.
- **Salomn empieza en la carta (19-nov-2026, Álvaro: los platos son lo fuerte
  de su web):** sus capturas van desde «La Carta» hasta el último plato, con la
  barra de su web arriba y todos los platos (hasta `ALTO_ZONA`). Lo hace solo el script (`ZONAS` en
  `scripts/capturas-trabajos.py`): si se rehacen, sale igual. Para que otro
  proyecto empiece en una sección, se añade ahí su slug con la sección de inicio
  y la de final.
- **Rendimiento (19-nov-2026):** cada captura tiene versiones pequeñas
  (`-movil-400/-640`, `-escritorio-700`) que salen solas de
  `scripts/capturas-trabajos.py`, y cada `<img>` lleva su `srcset`: al añadir
  un proyecto, copiar también el `srcset` y cambiar el nombre.
- **Logos (18-nov-2026):** cada proyecto lleva el logo del cliente al lado
  del número grande, plano y en nuestro azul, en vector (`assets/trabajos/logo-<slug>.svg`,
  nítido en cualquier pantalla). Se sacan con `scripts/logos-trabajos.py`
  (una receta por logo, trazado con potrace; instrucciones dentro). Las rayas
  del lápiz de ELNUBA se dibujan desde su geometría, no calcadas.
- **Salomn (18-nov-2026, Álvaro):** el logo dice SALOMN, TENERIFE y COMIDA
  AFRICANA (se llama «Salomn Tenerife»). Su eslogan original no se leía a ese
  tamaño, así que se compone aparte con `scripts/logo-salomn-trabajos.py`
  (huella y SALOMN calcados, TENERIFE y COMIDA AFRICANA en Montserrat) y va
  más alto que los otros dos. Cada uno lleva su alto en `.tr-logo--<slug>` para
  que pesen igual. El script también saca el símbolo de cada uno
  (`logo-<slug>-simbolo.svg`) para el índice. Nunca a color: con los colores de
  cada marca la página parece un collage.

- **Safari (26-nov-2026):** en el MacBook del socio el recuadro pequeño del
  móvil salía estirado hasta el largo de toda la captura: Safari no respeta el
  `aspect-ratio` de un recuadro con `position: absolute`. Se arregla con
  `min-height: 0` en `.tr-marco--movil`. **Comprobar siempre también con
  WebKit** (Playwright `p.webkit`, ya instalado): Chrome y Edge no lo enseñan.
- **Testimonios (26-nov-2026, Álvaro: «una sección de testimonios, más
  cuidada»):** sección `.tr-testimonios` antes del cierre, con la rejilla de
  un proyecto: comillas de contorno (como los números) y «Lo que dicen
  nuestros clientes»; a la derecha cinco estrellas que se encienden una a una
  (`initTestimonios`, `trabajos.ts`), la cita, otra frase y la firma con el
  símbolo de Salomn y enlace a la reseña. Frases LITERALES de la reseña de
  Malik Diop en Google (la única publicada), recortadas sin cambiar sus
  palabras; sin su cargo (no lo sabemos). Para otra reseña, copiar el
  `<figure>`. No meterla dentro de un proyecto: no cabía quieto en portátiles
  de 768 px de alto. Sin `Review` en el JSON-LD (Google no admite reseñas de
  la propia empresa en sus datos estructurados).
  **Con más reseñas (diseño aprobado por Álvaro el 26-nov-2026 con un
  ejemplo):** el CSS ya está en `trabajos.css` (`.tr-testimonios--varios`).
  1. A la `<section>` se le añade `tr-testimonios--varios`.
  2. En `.tr-testimonios-cabeza`, debajo del `h2`, la nota total y el enlace:
     `<p class="tr-nota"><strong>5,0</strong> <span class="tr-nota-estrellas" aria-hidden="true">(5 estrellas svg)</span><span class="tr-nota-total">N reseñas en Google</span></p>`
     y `<a class="tr-ver" href="(ficha de Google)" target="_blank" rel="noopener">Verlas todas en Google <span aria-hidden="true">↗</span></a>`.
     **La nota y el número, los reales de la ficha**: actualizarlos con cada reseña nueva.
  3. Los `<figure>` van dentro de un `<div class="tr-testimonios-lista">`. El
     primero, la destacada (como la de Malik, la que habla de resultados);
     los demás con `class="tr-testimonio tr-testimonio--fila"`: estrellas, una
     o dos frases literales (sin `.tr-testimonio-mas`), y la firma con el
     símbolo de su negocio (`logo-<slug>-simbolo.svg`) sin enlace propio.
  4. Como mucho 4 en la página; el resto se ve con «Verlas todas en Google».
  Comprobar en ordenador (la columna izquierda se queda fija al bajar) y móvil.

## Página `/automatizacion-procesos-ia/` (22-nov-2026)

Para «automatización de procesos con ia» (Keyword Planner, España: 100-1.000
búsquedas al mes; la búsqueda de IA con más volumen que no tenía página).
Explica AMG MAX™ como lo dice Álvaro: el desarrollo y la implantación de lo
que sale del diagnóstico. Textos sacados de su método
(`modelo-agencia-ia-y-cyber.md`), /consultoria/ y `llms.txt`. **Sin precio ni
plazo de AMG MAX™** hasta que Álvaro los dé. Las preguntas frecuentes están
dos veces (HTML y `FAQPage` del JSON-LD): si se cambia una, cambiar las dos.
**Es una página para EXPLICAR, no para vender (22-nov-2026, Álvaro):** con el
estilo de /consultoria/ «parecían una copia que dice cosas distintas y
confunde». Va con el estilo de /diseno-web/ (`.tr`, `.tr-cab`, `.tr-cierre`,
`.tr-hecho`) y las filas de la portada (`.srv-fila`): título grande, filas con
línea fina, sin tarjetas. **Solo lleva lo necesario para posicionar
«automatización» y da pie a AI & Cyber AMG™:** sin formulario, sin precios del
diagnóstico y sin garantías, que están en /consultoria/ (la página de venta);
los botones de arriba y del cierre llevan allí. No volver a darle el aspecto de
consultoría. Está en el sitemap (`STATIC_PAGES`), en `llms.txt` y la enlaza la
portada.

**Efectos (22-nov-2026, Álvaro: «está todo muy texto; algo visual para las
numeraciones, sin que parezca la de AI & Cyber»):** en `src/styles/automatizacion.css`
y `src/modules/automatizacion.ts`. (1) Bajo el título, puntos desordenados que
se alinean y una luz que recorre la línea: «primero se ordena, después se
automatiza». Arranca al entrar en pantalla (`.anima`). (2) Los cuatro pasos con
números de contorno 01-04 (como los de /diseno-web/) y una línea a la
izquierda que se llena al bajar; cada número se enciende al llegar a su paso.
(3) «¿Automatización o agentes de IA?» con cuatro opciones (conectar,
automatizar, agente de IA, nada de IA), cada una con un dibujo pequeño animado
del mismo estilo, separadas por líneas finas. (4) Preguntas frecuentes
desplegables (`<details>`, sin JS); las respuestas siguen siendo las del
`FAQPage`. La animación de la cabecera la mueve JS fotograma a fotograma (la
línea se desenreda con los puntos, luz con estela, onda en cada punto) y se
para cuando sale de pantalla. Con «reducir movimiento», todo quieto en su
estado final.

## Menú (22-nov-2026, Álvaro)

**AUTOMATIZACIÓN · AI & CYBER AMG™ · DISEÑO WEB · BLOG · CONTACTO.** BLOG estuvo fuera
del 21 al 22-dic-2026, mientras el blog estuvo vacío. Sin HOME:
el logo lleva a la portada. Automatización va primero porque es lo que busca
el cliente y lleva al diagnóstico (Álvaro: «que primero vaya automatización y
que eso dé pie a mi diagnóstico»). El nombre AI & Cyber AMG™ se queda en el
menú (término medio). Está en todas las páginas y en las dos plantillas del
blog de `scripts/`. Tamaños medidos cada 5 px de 700 a 1920 px en
`src/styles/nav.css`: al menos 40 px entre logo y menú. Si se cambia un texto
del menú, volver a medir.

**El brillo que late del botón CONTACTO se queda (10-dic-2026, Álvaro).** Se le
enseñó al lado de una versión con halo suave y quieto, y prefirió el actual:
«como está ahora me gusta más». No volver a proponer quitarlo aunque una
revisión de diseño lo marque como «brillo de IA».

## Títulos de pestaña: con guion

*18-nov-2026, Álvaro.* Todos los títulos (`<title>`, `og:title`,
`twitter:title` y el `name` del JSON-LD) separan con guion: `Página - AI MANGANELL`.
Nunca barra `|` ni punto `·`. La home es la única con la marca delante
(`AI MANGANELL - Consultoría de IA para empresas en Tenerife y Canarias`), a propósito.
Los posts del blog salen de `scripts/build-blog.js` y `scripts/post-template.html`,
que ya lo llevan así.

## Portada: títulos H1, H2 y H3 (22-nov-2026, Álvaro)

Álvaro: «nadie va a buscar "Solicita tu AI & Cyber"». Los tres niveles de
título tienen que **verse** y llevar lo que la gente escribe en Google
(sacado de las sugerencias de Google: «consultoría IA para empresas/pymes»,
«ciberseguridad empresas Tenerife», «empresas ciberseguridad Canarias»,
«automatizar procesos en mi empresa»).

- **Enfoque (22-nov-2026, Álvaro): que le encuentren por la consultoría de IA.
  La ciberseguridad es un añadido, no lo que se posiciona:** fuera de títulos,
  H1 y H2. No crear página de ciberseguridad. Estudio de palabras clave en
  `../aeo/clientes/aimanganell/palabras-clave-2026-11-22.md`.
- **H1** (`.hero-kicker`, frase corta encima del gancho, como la de
  /consultoria/): «Consultoría de IA para empresas en Tenerife y Canarias».
  Título de pestaña: «AI MANGANELL - Consultoría de IA para empresas en
  Tenerife y Canarias».
- **/consultoria/**: el H1 es la frase pequeña (`h1.p2-kicker`): «Diagnóstico
  de IA para empresas que no quieren romper lo que ya funciona». El gancho grande
  es `<p class="p2-hook">`. Título: «Diagnóstico de IA para empresas: AI & Cyber
  AMG™ - AI MANGANELL».
  *16-dic-2026: antes «Consultoría de IA para pymes…». Fuera «pymes» (norma de
  Álvaro y datos del planificador, España: «consultoría IA para empresas» 10-100
  al mes, «para pymes» menos de 10). Y «diagnóstico» en vez de «consultoría»
  para no pisar a la portada, que ya va a por «consultoría de IA para empresas»
  (una búsqueda = una página). Medido: el H1 ocupa lo mismo en 360, 390 y 1366 px.*
- El gancho grande («Sabes que deberías usar IA…») sigue igual, pero es un
  `<p class="hero-hook">`, no un título. No volver a hacerlo H1: dos H1
  confunden a Google.
- **H2 del formulario**: «Pide tu diagnóstico de IA» (el enlace a
  /consultoria/ va en «diagnóstico de IA»). El nombre AI & Cyber
  AMG™ sigue en el menú y en /consultoria/.
- **H2 + tres H3** en la sección `.srv-home`, debajo del formulario:
  «Inteligencia artificial y automatización para negocios» (16-dic-2026, antes
  «Consultoría de IA y automatización para pymes»: sinónimo del H1 en vez de
  repetirlo, y sin «pymes»; mismo alto en móvil y ordenador) → «Automatización de
  procesos con IA», «Con la seguridad revisada», «Diseño y desarrollo
  web en Tenerife». Filas con línea fina, sin tarjetas ni iconos. Enlazan a
  /automatizacion-procesos-ia/, /consultoria/ y /diseno-web/ (la del medio llevaba
  al blog hasta el 21-dic-2026). Textos sacados de
  /consultoria/ y `llms.txt`: no añadir promesas ni cifras que no estén allí.
- Estilos en `src/styles/hero.css`.

## IndexNow: avisar a Bing (y con él a ChatGPT) (22-nov-2026)

ChatGPT busca con el índice de Bing. La clave de IndexNow es el archivo
`ab9630900bb24e4c5a7ef82d4aee24e3.txt` de la raíz (es pública a propósito: no
borrarla). Tras publicar páginas nuevas o cambios grandes, avisar con un POST a
`https://api.indexnow.org/indexnow` con `host`, `key`, `keyLocation` y
`urlList` (las URL del sitemap). Respuesta 200 o 202 = recibido. Google no usa
IndexNow: para Google, Search Console (inspeccionar URL y reenviar el sitemap).
La web ya está en **Bing Webmaster Tools** (cuenta de Álvaro, con el sitemap
enviado desde el 19-nov-2026). Ahí se ven también los avisos de IndexNow y el
informe «AI Performance» (cuándo cita Copilot la web). A 22-nov-2026: 0 citas.

## Enlaces para WhatsApp: cada uno con su vista previa (26-nov-2026)

Álvaro manda la web por WhatsApp a tres tipos de negocio y la vista previa
(imagen, título y descripción) tiene que decir lo que le ofrece a cada uno:

- **Automatización:** `aimanganell.com/automatizacion-procesos-ia/`
- **Web nueva:** `aimanganell.com/diseno-web/`
- **Mejorar la web que ya tienen:** `aimanganell.com/mejorar-web/`. No es una
  página de verdad: lleva su propia vista previa y salta a `/diseno-web/` con
  JavaScript (WhatsApp no lo ejecuta, las personas sí). Sin meta refresh a
  propósito, `noindex` y fuera del sitemap. No borrarla: la tiene mandada.

Cada una tiene su imagen (`assets/compartir-<nombre>.jpg`, 1200 × 630), hecha
con `scripts/imagenes-compartir.py` sobre los trazos de `assets/og.jpg`. La
portada y el resto siguen con `og.jpg`. **Nada de «pymes»** en lo que se ve al
compartir (Álvaro). Si se cambia una imagen, cambiarle el nombre: WhatsApp
guarda las vistas previas y las imágenes ya vistas y no se entera del cambio.

**Para que salga la vista previa al enviarlo (26-nov-2026):** el enlace
completo, con `https://`, y esperar a que aparezca el recuadro con la imagen
antes de darle a enviar. Escrito como `aimanganell.com/diseno-web/` (sin
`https://`) o enviado antes de que cargue, WhatsApp manda solo el texto.

## Blog: vaciado el 21-dic-2026 y cómo se hace a partir de ahora

Álvaro: «borrar lo que no esté aportando y empezar a hacerlo bien». Datos:

- **Search Console** (16 meses; hay datos del 10-ago al 19-dic-2026): los 10
  artículos juntos, **3 clics y 380 impresiones**. Ninguna búsqueda de alguien que
  pueda contratar: la que más, «seguridad web reservas», 25 impresiones en el
  puesto 78.
- **Analytics** (1-ago a 20-dic-2026): de 3 a 5 personas por artículo.
- Eran artículos de n8n sacados de noticias (Meta Muse, Muse Glimmer, IA
  multiagente…), la mitad de ciberseguridad (que no se posiciona) y con «pyme» en
  la dirección. Ninguno valía la pena reescribirlo: se quitaron **los 10**.

Qué se hizo: los `.post`, sus portadas y sus páginas, a la Papelera (también siguen
en el historial de git, en el commit anterior al que los quita). Con el blog vacío,
`build-blog.js` pone `noindex` al listado y lo saca del sitemap. BLOG fuera del
menú (salvo en las dos plantillas del blog), y fuera los enlaces al blog de la
portada (la fila «Con la seguridad revisada» lleva ahora a /consultoria/), de
/gracias/ («Mientras tanto») y de `llms.txt`. Página `404.html` nueva: los
artículos viejos seguían en Google y llevaban a la página de error de GitHub, en
inglés; ahora llevan a una nuestra con lo que hacemos (rutas absolutas, `noindex`).

**Primer artículo publicado el 22-dic-2026** (`que-procesos-automatizar-empresa`): BLOG ha
vuelto al menú de todas las páginas (medido de 700 a 1920 px: 44 px de hueco como
poco) y a `llms.txt`. La tarjeta de /gracias/ no se ha repuesto. En la plantilla del
artículo se quitaron la etiqueta «ESCRITO POR» y el recuadro con resplandor del cierre
(ahora línea fina y título grande), y las descripciones ya no hablan de ciberseguridad.
Con un solo artículo, su tarjeta del listado va a lo ancho (`.blog-card:only-child`);
con dos se reparten el ancho y con tres o más van en columnas. El filtro por categoría
no sale hasta que haya 7 artículos. Para que un artículo no salga en Google
mientras se revisa, `"noindex": true` en su `.post`.

**Cómo se hace a partir de ahora** (cada artículo tiene que cumplir todo):

1. Responde a **una búsqueda real** que haría alguien que puede contratar, con
   volumen comprobado en el planificador de Google Ads. Nada de noticias.
2. Del enfoque: IA y automatización para empresas, o diseño web en Tenerife. No
   ciberseguridad (decisión del 22-nov-2026).
3. Lleva **algo real de Álvaro**: un caso, una cifra o una captura que se pueda
   enseñar. Sin eso, no se publica (es el `[PENDIENTE` que ya deja n8n).
4. Enlaza a la página de servicio que le toca y no compite con ella (una búsqueda,
   una página).
5. Sin «pyme» ni «pymes» en título, dirección ni texto.
6. Se mide en el análisis mensual del día 16
   (`../aeo/clientes/aimanganell/seguimiento-mensual-INTERNA.md`). Si a los tres
   meses no sale por su búsqueda, se reescribe o se quita.
7. **La portada la hacemos nosotros (22-dic-2026, Álvaro: «hazla tú, no la saques de
   ningún sitio»).** Ni fotos de clientes, ni bancos de
   fotos, ni fotos grises de oficina hechas con IA: descartó las tres cosas. Tiene que
   verse de qué va el artículo. La primera es un dibujo en 3D propio, oscuro y con el
   azul de la marca: `python scripts/portada-procesos.py salida.jpg` (la escena está en
   `scripts/portada-procesos.html`). La segunda, con la misma luz y el mismo azul:
   `scripts/portada-mapa.html` (maqueta de ciudad con un marcador de mapa; se saca con
   `python scripts/portada-procesos.py salida.jpg 1600 700 "" portada-mapa.html`, unos
   4 minutos). Para el siguiente artículo, partir de ellas: que se note que son serie.
8. **Los casos, sin el nombre del cliente (22-dic-2026, Álvaro)** ni pistas que lo delaten
   (sector exacto, años, cifras, temporada). «Una empresa mayorista de Tenerife» y ya.
9. **Nuestra propia ficha o web no se pone de caso (22-dic-2026, Álvaro: «no pongas el
   ejemplo de nosotros, pon ejemplos»)**: ni nuestros puestos en Google ni nuestras reseñas.
   Se explica con ejemplos de negocios corrientes (una pizzería, un fontanero…), que se vea
   que son ejemplos y no clientes. Si no hay un caso de cliente que contar, vale con esto
   en lugar de la regla 3.
