# Handoff de Diario UNO

La primera entrega cubre **la home `/` y la portada de sección general
`/portada-seccion`**, aprobadas en mobile y desktop. La sección general tiene
dos páginas de muestra. El inventario registra las vistas que siguen en
diseño y el estado del footer compartido. [Estado del proyecto](./PROGRESS.md)

Los archivos de esta entrega describen cómo se presenta el contenido.
Dos al Cubo definirá el modelo de datos, las integraciones y los flujos del CMS
en su etapa de implementación.

## Dos al Cubo · Web

1. Abrir `/`, `/portada-seccion` y `/portada-seccion?pagina=2` en la
   versión de referencia. Revisar mobile y desktop, con especial atención al corte
   entre 1023 y 1024 px. [Arranque del prototipo](./README.md#requisitos-y-arranque)
2. Usar los colores, las fuentes y las medidas de la guía visual. En la home,
   revisar Apertura con AHORA, la grilla 7/5 de Principal + cuatro y las
   proporciones de fotos y videos. En la sección, revisar la principal, el
   listado y el lateral de publicidad. [Guía visual](./DESIGN.md) · [Portada de sección](./PORTADA_SECCION.md)
3. Consultar los cupos, el orden de las piezas y los acuerdos editoriales
   sobre instancias de bloques. Las capturas del catálogo muestran la
   composición. Los colores vigentes están en el prototipo y en los valores
   de diseño. [Catálogo de formatos](./CATALOGO_FORMATOS_PORTADA.md) · [Valores de diseño](./tokens.json)

Desde 1024 px, con un puntero preciso como el mouse, las fotos de Apertura,
Principales y Principal + cuatro en la home se amplían al 105 % al pasar el
puntero por la tarjeta. En la sección general sucede lo mismo con la nota
principal y las tarjetas del listado. La foto queda recortada dentro de su
marco, que conserva el tamaño. En dispositivos táctiles, el efecto queda
inactivo.

## React Native · App mobile

1. Abrir las mismas páginas en mobile. En la home habitual, revisar el orden
   **Apertura → AHORA → Principales**. En sección, la primera página muestra
   la principal, un anuncio de muestra y diez notas. La segunda arranca por
   el listado. [Portada de sección](./PORTADA_SECCION.md#mobile--hasta-1023-px)
2. Tomar los estilos mobile como referencia en unidades lógicas de la app.
   En la maqueta web con base de 16 px, los titulares de Principal + cuatro,
   Apertura y EN VIVO miden 18, 22 y 24 px. Las miniaturas de la sección
   general miden 120 × 90 px. [Tipografía y uso en React Native](./DESIGN.md#tipografía-editorial) · [Valores de diseño](./tokens.json)
3. Revisar el deslizamiento de Principales, la apertura de resúmenes de AHORA,
   la paginación y el reproductor vertical en modal. Conservar el orden de
   lectura, el texto alternativo de los medios y los estados de cierre y foco
   en los controles equivalentes de la app. [Interacciones del prototipo](./DESIGN.md#patrones-de-interacción-que-ya-existen)

## Datos de presentación de la home

Los [ejemplos JSON](./docs/ejemplos-handoff.json) reúnen contenido ficticio,
copias locales de fotos y direcciones de medios ilustrativas. Cada entrada
muestra los datos de una instancia o de una pieza representativa. Los cupos
se consultan en la tabla. Los nombres de campo sirven para leer los ejemplos.

- Las fotos incluyen ruta y texto alternativo. Las notas mantienen su orden
  editorial. La foto de respaldo de Senatus es parte de su selección local.
- MAM, Shorts y Branded tienen fuentes y reproductores propios. Cada video
  conserva el ID que trae de su fuente al cambiar de posición o de vista.
- La resolución de datos ocurre antes de mostrar el bloque. Un bloque de
  videos se omite si su fuente devuelve cero piezas utilizables. Los casos
  con reserva visual, foto de respaldo o dependencia de un reproductor
  externo están indicados en la tabla.

| Formato | Datos y cupos | Comportamiento en la maqueta |
|---|---|---|
| `cobertura-video` | Una cobertura con título, bajada, firma, estado, video y dos relacionadas con categoría y título. Las relacionadas pueden llevar bajada y firma. | Ante falta de una URL de video se omite la cobertura. Con video, hay controles nativos, reproducción automática silenciada y repetición. |
| `cabecera-editorial` | Una Apertura y seis Principales. AHORA Agencia muestra cinco noticias en mobile. El lateral desktop reúne seis de AHORA, un anuncio 300 × 600, una encuesta y cuatro avances de IA. Los resúmenes incluyen las contribuciones con sus atribuciones de muestra. | AHORA y sus resúmenes funcionan en la interfaz. Apertura y Principales se preparan con fotos locales. La encuesta del lateral muestra resultados simulados. |
| `principal-cuatro` | Rótulo y acento de sección. Una nota principal con foto, titular, bajada y firma. Cuatro secundarias con foto, categoría, título y firma cuando corresponde. | Las tres instancias usan una selección local. La principal de Crimen enlaza al borrador de detalle para probar la navegación. |
| `retratos` | Seis perfiles con foto vertical 3:4, titular y texto alternativo. | Usa retratos locales. El titular va debajo en mobile y sobre la foto en desktop. |
| `firmas` | Cuatro piezas con autor, avatar y titular. Pueden mostrar una rúbrica, visible en desktop. | Las tarjetas son muestras de lectura y tienen tratamiento visual al pasar el puntero. |
| `panel-deportivo` | Identidad, agenda, cinta de novedades, una nota principal con foto, titular y firma, y cuatro secundarias. | La agenda carga en un panel de DataFactory. La cinta y las notas usan muestras locales. Ante un fallo del widget, las noticias conservan su fuente. |
| `ultimas-noticias` | Diez notas ordenadas con foto horizontal y titular. Categoría y firma cuando corresponda. | Lista vertical en mobile y dos columnas en desktop. «Cargar más noticias» representa un control en la maqueta. |
| `videos-mam` | Playlist y piezas normalizadas con ID y URL de video, más título, miniatura, duración y enlace a nota cuando esté disponible. Hasta quince piezas visibles en la grilla desktop. | Se omite sin piezas con ID y URL. El modal permite cambiar de pieza, pausar y controlar el sonido. |
| `videos-shorts` | Playlist YouTube, hasta doce piezas con ID, titular y miniatura. Seis visibles en desktop. | Se descartan entradas sin ID o miniatura. Se omite si faltan clave o piezas utilizables. El reproductor de YouTube se monta al abrir el modal. |
| `videos-branded` | Marca, logo si existe, categoría, rótulo de sponsor y hasta diez videos verticales con ID, URL, miniatura si existe y texto comercial. | Se omite cuando falta un video vertical utilizable. La marca y los textos son muestras. El modal brinda pausa y progreso, con material de muestra mudo. |
| `participacion-analisis` | Una pregunta, cuatro opciones con porcentajes y total de votos. Dos piezas de Senatus con titular, bajada y firma. La primera admite video con foto de respaldo y la segunda usa foto. | Si falta el video, Senatus muestra la foto de respaldo y conserva las dos piezas. La encuesta representa los resultados y el acceso al historial en forma visual. |
| `transmisiones-anuncio` | Canal 7, Radio Nihuil y una creatividad publicitaria 300 × 250. Cada señal tiene identidad y reproductor. | Canal 7 monta su reproductor en el bloque. Radio Nihuil lo monta al tocar reproducir. La disponibilidad de la señal depende de su reproductor. |
| `grafico-chat` | Un espacio de gráfico y un chat, en ese orden. | Mobile muestra una reserva para el gráfico y desktop una muestra audiovisual local. El chat acepta texto y devuelve una respuesta fija de demostración. |
| `publicidad-adaptable` | Una creatividad por contexto con etiqueta y tamaños. El catálogo contempla identidad de campaña, recurso y destino cuando estén definidos. | El anuncio tras Ovación muestra un rectángulo 300 × 250 en mobile y una pieza horizontal de Vendimia en desktop. Su llamada a la acción es visual. |
| `espacio-juegos` | Un espacio con identidad y una experiencia seleccionada o una reserva visible. | Mobile ofrece un Sudoku editable a partir de un tablero fijo. Desktop muestra la reserva de 400 px. |

Las condiciones de ausencia describen las fuentes que ya se resuelven en el
prototipo. Para formatos estáticos y compuestos, consultar los acuerdos de
instancias y posición editorial antes de definir cómo administrar faltantes
en el CMS. [Acuerdos editoriales](./CATALOGO_FORMATOS_PORTADA.md#cómo-usar-este-catálogo)

## Datos de presentación de la sección general

| Estado | Contenido compartido | Diferencia por ancho |
|---|---|---|
| Primera página | Nombre de sección, una nota principal, diez notas y paginación. Cada nota tiene foto, titular y firma. La principal y las tarjetas desktop incluyen bajada. | Desktop lista en dos columnas por cinco filas y reserva dos anuncios en el lateral. Mobile intercala un anuncio de muestra después de la principal y muestra las diez notas con foto a la derecha. |
| Segunda página | Nombre de sección, diez notas nuevas con los mismos campos y paginación. | El listado empieza debajo del cabezal en los dos anchos. Desktop conserva el lateral. |

La paginación navega entre dos selecciones de muestra. La primera página usa
`/portada-seccion` y la segunda `/portada-seccion?pagina=2`. Las notas de
las dos páginas son piezas visuales de muestra. [Diseño y paginación](./PORTADA_SECCION.md)

## Versión de referencia

La etiqueta [`handoff-v1`](https://github.com/JuanQuibar/disenio2026/tree/handoff-v1)
fija el código y las fichas de esta primera entrega. Para verla en local,
usar esa versión y seguir el [arranque del prototipo](./README.md#requisitos-y-arranque).
El estado de Vercel del commit etiquetado en GitHub lleva al despliegue
correspondiente.
