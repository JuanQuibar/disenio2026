# Guía visual vigente — Diario UNO 2026

El **look and feel y la estructura de la portada `/`** están aprobados. La
portada de sección genérica `/portada-seccion` también quedó aprobada en desktop
y mobile. La paleta cromática de esta guía es la **referencia vigente** del
prototipo. Las decisiones visuales aquí reunidas sirven para diseñar otras
páginas del sitio. Esta guía no convierte una composición de
home en plantilla obligatoria para notas o formularios. El estado de cada
página está en [PROGRESS.md](./PROGRESS.md); la especificación y las capturas de los 15
formatos de home están en el
[catálogo de portada](./CATALOGO_FORMATOS_PORTADA.md). La versión detallada
anterior de este documento permanece en el
[archivo histórico](./archivo/2026-10-26/DESIGN.md).

## Referencias y criterio de uso

1. **`/` es la referencia principal** porque es la portada aprobada e
   implementada en mobile y desktop. Inspeccionar su estado actual antes de
   derivar componentes, colores o comportamiento.
2. **Stitch complementa la lectura visual del desktop.** El proyecto contiene
   una pantalla de portada desktop, identificada en
   [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md#referencias-para-diseñar-lo-que-falta).
   No hay en Stitch diseños de los detalles de nota, portadas de sección,
   registración o 404. No copiar literalmente elementos que contradigan la
   portada local aprobada.
3. **`/detalle-nota` es un borrador revisable.** Su estructura actual puede
   ayudar a listar contenido y acciones existentes, pero no define el estilo
   aprobado de los futuros detalles.
4. **`/portada-seccion` es el patrón aprobado para secciones generales.** La
   [ficha de la portada de sección](./PORTADA_SECCION.md) registra su composición,
   medidas y límites del prototipo.

Para un cambio nuevo, distinguir siempre entre **aprobado**, **muestra temporal**
y **propuesta por revisar**. No presentar un control meramente visual o un dato
ficticio como funcionalidad cerrada.

## Identidad compartida

Diario UNO es un medio periodístico digital de Mendoza. El diseño busca
**credibilidad, seriedad y modernidad** con jerarquía editorial clara, medios
visuales de calidad y movimiento discreto. La home favorece el consumo directo
de resúmenes, video y transmisiones; cada página nueva debe resolver su propia
lectura y navegación según su propósito.

| Recurso | Valor actual | Uso en el prototipo |
|---|---|---|
| Logo UNO | `#4298d4` | Logo del header mobile y desktop en todas las rutas. Sin halo. |
| Azul institucional editorial | `#1c69a8` | Enlaces, acentos, foco y cabezal de la portada de sección genérica; ya no es el color del logo visible. |
| Azul de interfaz | `#005087` | `interface-blue` en títulos, bordes y estados de algunos módulos desktop. |
| Celeste auxiliar | `#38bdf8` | Algunos hovers y detalles del header. |
| Carbón editorial | `#111827` | Paneles oscuros, titulares sobre tarjetas claras, marco de la home mobile y panel MAM de `/` desktop. |
| Header desktop superior | `#0a0f18` | Franja de servicios. |
| Azul noche de cabecera | `#0b1320` | Barra principal desktop y header mobile de todas las rutas. |
| Texto de bajadas | `#374151` | Bajadas editoriales sobre fondo claro en mobile y desktop; `#6b7280` queda para firmas y metadatos. |
| Rojo de actualidad y suscripción | `#ef4444` | Indicadores, insignias y controles de actualidad, y «SUSCRIBITE» en desktop. Ovación conserva `#d1222a`. |
| Rojo textual | `#dc2626` | Rótulos rojos pequeños sobre blanco, como «LIVE» mobile. |
| Negro audiovisual | `#000000` | Fondos de video. |
| Fondo desktop de home | `#f1f5f9` | Lienzo de la portada con módulos blancos. |
| Superficie de contenido | `#ffffff` | Tarjetas, paneles y espacios de lectura. |
| Titulares editoriales | Playfair Display | Noticias generales y jerarquía principal. |
| Interfaz y cuerpo | Geist | Bajadas, navegación, controles y deportes. |
| Datos compactos | Geist Mono | Relojes y lecturas numéricas cuando corresponda. |

Ovación es una excepción visual deliberada: su módulo aprobado utiliza panel
`#111827`, logo propio, detalles rojos y titulares Geist en mayúsculas. Una
portada o nota de Ovación debe partir de esa identidad, no del diseño deportivo
que aparecía en la antigua referencia de Stitch. Opinión se distingue en la
home por retratos de autores y titulares serif en itálica; sus detalles aún
requieren diseño propio.

## Paleta cromática vigente

La paleta vigente tiene este alcance:

- **Identidad compartida:** `LogoIcon` usa un solo `#4298d4` en todos sus trazos,
  en mobile y desktop y en todas las rutas. No hay halo, degradé ni sombra
  luminosa detrás del logo. Los SVG
  alternativos guardados en `public/` no se usan en el header actual y conservan
  sus variantes históricas; el componente visible es la referencia vigente.
- **Desktop desde 1024 px:** el header conserva dos fondos distintos, franja
  superior `#0a0f18` y barra principal `#0b1320`; el fondo de «SUSCRIBITE» es
  `#ef4444` en todas las rutas. En `/`, el panel MAM pasó a
  `#111827`. El lienzo de la home sigue en
  `#f1f5f9`.
- **Mobile hasta 1023 px:** el header de todas las rutas usa `#0b1320`. La home
  conserva el marco `#111827`. Los titulares editoriales sobre
  tarjetas claras usan `#111827` y sus bajadas visibles usan `#374151`. El
  módulo AHORA con reloj tiene la lista
  sobre `#111827`; su cabezal transparente deja ver el mismo marco. Los
  rótulos sobre carbón y los titulares de Ovación conservan texto claro. MAM
  mobile mantiene su panel blanco y los lienzos propios de video siguen negros.
- **Pie de página pendiente de diseño.** El prototipo muestra un pie
  provisional. El diseño definitivo será común a todas las páginas.
- **Rojo editorial y bajadas:** los indicadores, insignias y controles de
  actualidad usan `#ef4444`. El rótulo «LIVE» sobre blanco usa `#dc2626` para
  conservar legibilidad. Las bajadas editoriales de `/` usan `#374151` también
  en desktop; el gris `#6b7280` se reserva para firmas y metadatos.

[tokens.json](./tokens.json) reúne los colores compartidos en hexadecimal.
`header` identifica el fondo de la cabecera y `surface-editorial` el carbón
de marcos y paneles. `text-primary` identifica el color de los titulares.
El prototipo usa [design-tokens.css](./app/design-tokens.css), generado con
`npm run tokens:generate` a partir del JSON. El build comprueba que ambos
archivos estén sincronizados.

Las reglas están en [globals.css](./app/globals.css),
[home.css](./app/components/home/home.css) y
[icons.tsx](./app/components/icons.tsx). La revisión en Chrome compartido
confirmó los colores calculados del logo, el marco y los textos mobile. Para
páginas nuevas, usar los valores de esta guía según la función de cada color y
resolver su composición propia.

## Responsive y composición

- Diseñar **mobile primero** y resolver también desktop. En el prototipo, el
  cambio visual principal ocurre a **1024 px**; hasta 1023 px se conserva la
  estructura mobile. Comprobar el corte en 1023/1024, no solo los extremos.
- La cabecera de `/` distribuye Apertura y Principales en **8 columnas** y el
  lateral en **4**. La sección general comparte ese reparto y ajusta la
  separación para que entre el anuncio cuando el desktop es angosto.
- El header pertenece al marco compartido del sitio. En desktop, el
  header inicia con franja de servicios y barra principal; al desplazarse la
  página se compacta y permanece la barra principal. Las páginas nuevas deben
  comprobar su contenido bajo ese header en ambos estados. Mobile usa el
  header compacto existente.
- La franja de servicios desktop distribuye con la misma separación clima,
  «Cruce a Chile: abierto», dólar oficial, Merval, riesgo país, fecha y el
  enlace «Canal 7 & Radio Nihuil EN VIVO», en ese orden y sin separadores. El
  clima, las cotizaciones, el riesgo, la fecha y el estado del cruce son muestras
  fijas. «Abierto» va en blanco y el semáforo horizontal tiene un marco tenue y
  redondeado, con rojo y amarillo atenuados y verde encendido. La fecha se
  muestra desde 1280 px; entre 1024 y 1279 px se omite de la cinta para que las
  demás piezas entren en una fila.
- Recortar las fotos según su función. Los retratos, las fotos de noticias y
  los videos verticales conservan las proporciones de sus formatos.
- Los titulares y bajadas de noticias en la home fueron probados con textos
  largos y se muestran completos en sus posiciones editoriales principales.
  En páginas nuevas, definir la jerarquía tipográfica para lectura prolongada
  sin cortar el título principal por conveniencia del layout.

El [catálogo](./CATALOGO_FORMATOS_PORTADA.md) contiene la composición,
cantidad de piezas, diferencias responsive e interacciones de cada formato de
portada. Las capturas allí enlazadas muestran la implementación aprobada.

### Anchos y separaciones

La home y la portada de sección general comparten el ancho máximo y los
márgenes laterales. Las medidas están en [tokens.json](./tokens.json).

| Medida | Mobile | Desktop |
|---|---:|---:|
| Ancho máximo de página | 1360 px | 1360 px |
| Margen lateral mínimo | 8 px | 32 px |
| Separación entre módulos de la home | 8 px | 24 px |
| Separación entre columnas de Apertura con AHORA, y de EN VIVO | — | 24 px |
| Separación entre columnas de la sección general | — | 21 px de 1024 a 1108 px, 24 px desde 1109 px |
| Separación entre la principal y el listado de Política, Sociedad y Crimen | — | 32 px |

La separación entre módulos de la home usa `0.5rem` y `1.5rem`. La tabla
muestra sus valores con la base web de 16 px.

### Bordes redondeados y sombras

Los valores compartidos están en `radii` y `shadows` de
[tokens.json](./tokens.json).

| Uso | Radio | Sombra |
|---|---:|---|
| Panel de Apertura, panel mobile de Principales y módulos 1+4 en desktop | 8 px | Dos capas, `editorial-panel` |
| Tarjetas mobile de Apertura, Principales y EN VIVO | 6 px | Dos capas, `editorial-panel` |
| Cabezales 1+4 y marco de la foto de Apertura en desktop | 6 px | Suave, `editorial-subtle` |
| Nota principal, panel de listado y espacios publicitarios de la sección general | 8 px | Una capa, `editorial-surface` |
| Tarjetas del listado desktop de la sección general | 8 px | Una capa, `section-story` |
| Panel MAM en desktop | 12 px | Dos capas, `editorial-raised` |

En la sección general mobile, el cabezal y el listado forman una superficie.
El cabezal redondea las esquinas superiores y el listado las inferiores, a 8 px.
Los radios `card` y `panel` conservan `0.375rem` y `0.5rem`
respectivamente, equivalentes a 6 y 8 px con la base web de 16 px.

## Portada de sección genérica

- Política, Sociedad, Economía y otras secciones generales comparten la
  plantilla de `/portada-seccion`: nombre de sección azul `#1c69a8` en Geist
  mayúsculas y peso 800, acompañado por una línea azul. El nombre es la
  jerarquía principal de la página; no agregar un cabezal «Principales» antes
  del listado.
- En desktop, el cabezal y la grilla de dos columnas ocupan el área editorial
  de ocho columnas. La nota principal con formato de Apertura aparece solo en
  la primera página; desde la segunda, la grilla comienza bajo el cabezal. El
  lateral de cuatro columnas aloja dos anuncios 300 × 250 sticky, fuera del
  cabezal.
- En mobile, cabezal y notas forman un contenedor blanco. La principal sigue el
  formato de Política mobile de la home solo en la primera página; las siguientes
  comienzan con el listado bajo el cabezal. Las notas del listado llevan título
  y firma a la izquierda, foto 4:3 a la derecha y más aire vertical entre filas.
  Mantener la misma selección de noticias que en desktop y paginar después de
  diez notas. Como en `/` mobile, el marco y los titulares usan `#111827`, el
  header usa `#0b1320` y la bajada principal usa `#374151`. El nombre de
  sección y su línea conservan `#1c69a8`.

Las medidas y funciones efectivas de esta página están en
[PORTADA_SECCION.md](./PORTADA_SECCION.md). Las fotos y anuncios de la maqueta
no son contenido final.

## Tipografía editorial

[tokens.json](./tokens.json) reúne las familias tipográficas y los estilos de
titulares, bajadas y firmas de la home y la sección general. El campo `use`
indica el módulo y el ancho en que se usa cada estilo. El prototipo usa las
medidas generadas en [design-tokens.css](./app/design-tokens.css).

- **Jerarquía de la home.** En mobile, Principal + cuatro usa 18 px,
  Apertura 22 px y EN VIVO 24 px con la base web de 16 px. Desde 1024 px,
  usan 28, 32 y 36 px, respectivamente. Apertura conserva los 32 px en todo
  desktop. En una jornada habitual, Apertura encabeza la home con AHORA en
  el lateral desktop. EN VIVO se reserva para coberturas extraordinarias.
- **Principal de sección.** En mobile comparte el titular de Política,
  de 18 px, peso 400 e interlineado de 24,75 px. En desktop usa un titular
  fluido entre 26 y 36 px.
- **React Native.** Usar los estilos mobile y convertir los tamaños a unidades
  lógicas de la app. En la referencia web, `1rem` equivale a 16 px con la
  configuración base. Un `lineHeight` sin unidad es un multiplicador del
  tamaño. `system` identifica texto compuesto con la familia del dispositivo.

## Títulos y bajadas para todas las pruebas

Toda prueba visual de una página o módulo editorial que tenga títulos o bajadas
debe alternar los textos de `app/content/typography-calibration.ts`. Usar
`getCalibrationTitle(index)` y `getCalibrationSummary(index)` avanzando el índice
entre piezas para recorrer sus diez variantes, sin repetir siempre la misma;
los helpers vuelven al inicio al agotarlas. Esto se aplica también a los
detalles de nota, portadas de sección y variantes de Opinión u Ovación cuando
tengan esos campos.

El objetivo es comprobar la composición con textos largos y variados, en mobile
y desktop. No reemplazar el dataset por copys breves elegidos para que el
layout parezca funcionar. El contenido es ficticio y solo calibra la interfaz;
volantas, controles, cuerpo de nota y demás textos cumplen otras funciones.
Las maquetas existentes que todavía usan titulares o bajadas fijos se alinean
con esta regla al intervenirlas.

## Fotos de muestra para páginas nuevas

1. **Elegir la foto.** Usar el material que aporte Diario UNO para la página.
   Completar el conjunto con fotos de Pexels elegidas para el tema y el
   encuadre de cada pieza. Revisar el recorte previsto en mobile y desktop.
2. **Guardar la copia.** Descargar cada foto seleccionada en
   `public/fotos-muestra/<pagina>/`, con un nombre descriptivo y un tamaño
   acorde al uso. Usar JPG, WebP o AVIF. Si la misma foto sirve en otra
   pantalla, reutilizar el archivo.
3. **Vincularla a los datos de muestra.** Guardar la ruta del archivo y su
   texto alternativo. Conservar allí la procedencia de la foto, con la URL de
   su ficha original si viene de Pexels y el autor si figura. Por ejemplo,
   `public/fotos-muestra/detalle-nota/vinedo.webp` se carga como
   `/fotos-muestra/detalle-nota/vinedo.webp` en local y en Vercel.

La selección queda fija para las pruebas y viaja con la versión de la
maqueta que se publique.

## Patrones de interacción que ya existen

- Los carruseles MAM, Shorts y Branded abren un modal vertical. En mobile ocupa
  el viewport; desde 1024 px centra el video 9:16 sobre la home atenuada. Los
  controles, el sonido y la carga de player dependen de cada fuente. No usar
  JW Player ni asumir que todas las fuentes se comportan igual.
- Última hora mobile y el lateral AHORA/IA permiten leer resúmenes sin salir de
  la portada, con cierre explícito, Escape y retorno del foco. Esta solución
  pertenece a esos módulos; no reemplaza por sí sola una página de detalle.
- La encuesta, varios botones, hovers y anuncios de la maqueta muestran estados
  visuales sin persistencia o destino real. Al diseñar otra página, identificar
  qué acción funcionará en el prototipo y qué queda representado solamente.
- Los indicadores en vivo y el ticker de Ovación respetan la preferencia de
  movimiento reducido. Toda nueva interacción debe conservar controles
  identificables, foco visible, navegación con teclado y texto alternativo para
  medios informativos.

## Cómo diseñar una página pendiente

1. Elegir una familia del [inventario](./PROGRESS.md#inventario-de-pantallas)
   sin imponer un orden general. Revisar `/` en mobile y desktop, su formato
   relacionado en el catálogo y la pantalla de Stitch para el lenguaje desktop.
   Si existe una maqueta local de esa familia, registrar qué partes son
   reutilizables y cuáles son solo muestra.
2. Definir para esa página su propósito editorial, contenido necesario,
   jerarquía, navegación, medios, anuncios, interacciones y estados visibles.
   Marcar las preguntas que requieran una decisión del usuario; no completar
   con supuestos de CMS, autenticación o datos en tiempo real.
3. Proponer mobile y desktop con un criterio compartido de marca, pero con una
   composición adecuada a la página. Usar los textos de calibración y la
   [selección fija de fotos](#fotos-de-muestra-para-páginas-nuevas). Revisar
   espacios vacíos, tamaño de medios,
   desplazamiento, header fijo, teclado y movimiento reducido.
4. Registrar la solución específica **después de su aprobación**: actualizar
   su estado en PROGRESS y añadir aquí únicamente las reglas visuales que
   deban respetar diseños posteriores. Si se usa una nueva pantalla de Stitch,
   guardar su identificación y distinguir propuesta de decisión aprobada.

Esta guía describe el prototipo público. La implementación posterior del
proveedor del CMS se documentará cuando estén terminadas las páginas; sus
herramientas, modelo de datos y pantallas internas no se deducen de estos
patrones visuales.
