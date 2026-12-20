# PROGRESS — Estado vigente y próximos diseños

> Punto de entrada para retomar el proyecto. Describe qué está aprobado, qué existe
> solo como maqueta y qué falta diseñar. La bitácora completa anterior está en el
> [archivo histórico](./archivo/2026-10-26/PROGRESS.md).
>
> Después, leer [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) para el propósito y la
> arquitectura, [README.md](./README.md) para ejecutar el prototipo y
> [DESIGN.md](./DESIGN.md) antes de trabajar en una interfaz.

## Estado actual — 2026-12-20

El **look and feel y la estructura de la portada están aprobados**. La
portada vigente es `/`, responsive y consolidada en mobile y desktop. Desde
1024 px usa la composición editorial 8/4. La antigua dirección `/opcion`
redirige a `/`.

La migración del sitio está aprobada. El repositorio pasa a servir de referencia
para el equipo web de Dos al Cubo y para la desarrolladora de React Native, que
tomará como referencia la versión mobile. El diseño de las demás páginas
públicas continúa en paralelo.
La portada de sección genérica `/portada-seccion` quedó **aprobada en desktop y
mobile**. `/detalle-nota` ya existe, pero su composición es un **borrador
revisable**, no un detalle aprobado. La portada de Ovación ya tiene una
**propuesta en `/deportes`**: su desktop está en calibración y falta diseñar la
versión mobile. La composición que se ve en mobile es provisoria. La página
sigue sin aprobación.

El pie de página actual es provisional. Su diseño está pendiente y será
compartido por todas las páginas.

Las demás familias pendientes aún no tienen ruta ni diseño en este repositorio.
No hay un orden obligatorio: se elige la próxima pantalla según la necesidad de
cada sesión.

La primera entrega de referencia abarcará las páginas aprobadas. Sus colores
compartidos, los [estilos tipográficos editoriales](./DESIGN.md#tipografía-editorial),
los [anchos, márgenes y separaciones de grilla](./DESIGN.md#anchos-y-separaciones)
y los [bordes redondeados y sombras](./DESIGN.md#bordes-redondeados-y-sombras)
están en [tokens.json](./tokens.json). Las páginas nuevas siguen la
[regla de selección y guardado de fotos](./DESIGN.md#fotos-de-muestra-para-páginas-nuevas).
La home y la sección general usan una selección fija de fotos de muestra
guardadas en el proyecto. [Apertura y Principales](./app/content/home-editorial-samples.ts),
[Principal + cuatro](./app/content/home-lead-list-samples.ts),
[Gente, Opinión, Ovación y Últimas Noticias](./app/content/home-section-samples.ts),
[EN VIVO](./app/content/home-coverage-sample.ts) y
[Senatus y Encuesta](./app/content/home-participation-samples.ts)
reciben su contenido de muestra a través de sus wrappers.
[HANDOFF.md](./HANDOFF.md) reúne las fichas para ambos equipos y las reglas
de presentación, con [ejemplos de los 15 formatos](./docs/ejemplos-handoff.json)
y de las dos páginas de la sección general. El repositorio incluye una
[plantilla de configuración](./.env.example) para instalar el prototipo.
La revisión final de la home y las dos páginas de sección general pasó con
una instalación limpia, TypeScript y una compilación sin claves de Pexels ni
YouTube. En Chrome se comprobaron el corte de 1024 px, la paginación, el zoom
de las fotos en desktop y los estados de los bloques sin claves. La
paginación mobile de Principales se puede usar con teclado y muestra el
foco y la noticia actual. La primera entrega de la home y la sección general
queda identificada por la etiqueta `handoff-v1`.
[Versión de referencia](./HANDOFF.md#versión-de-referencia)

El prototipo Next.js sigue siendo el entorno de trabajo para diseñar las
páginas pendientes y, más adelante, integrar la API de Dos al Cubo.

## Inventario de pantallas

| Familia | Estado en este repositorio | Referencia para continuar |
|---|---|---|
| Portada `/` | Aprobada | Fuente implementada del lenguaje visual y responsive. |
| Detalle de nota común `/detalle-nota` | Borrador revisable | Revisar sus elementos y rediseñar lo necesario a partir de la portada. |
| Detalle live blog | Pendiente de diseño | Definir su experiencia específica cuando se aborde. |
| Videonota | Pendiente de diseño | Definir la relación entre video y lectura cuando se aborde. |
| Detalle de nota de Ovación | Pendiente de diseño | Tomar la identidad deportiva aprobada en la home. |
| Detalle de opinión | Pendiente de diseño | Tomar la identidad de Opinión aprobada en la home. |
| Portada de sección genérica `/portada-seccion` | Aprobada en desktop y mobile | [Composición, medidas y alcance funcional](./PORTADA_SECCION.md); plantilla para secciones generales. |
| Portada de Ovación `/deportes` | Desktop en calibración; falta la versión mobile | [Composición y alcance](./DEPORTES.md); parte de la identidad deportiva aprobada en la home. |
| Registración | Pendiente de diseño | Acordar contenido y estados antes de fijar su experiencia. |
| Página 404 | Pendiente de diseño | Diseñar una salida coherente con el sitio. |

Este es el inventario inicial; pueden agregarse otras pantallas. Una fila pasa a
«aprobada» solo después de una aprobación explícita de su diseño. Los posibles
flujos de autenticación, publicación o actualización de contenido no se infieren
de la maqueta.

## Referencias y decisiones vigentes

- La portada `/` es la referencia implementada. [DESIGN.md](./DESIGN.md) resume
  su lenguaje y cómo extenderlo. El [catálogo de formatos](./CATALOGO_FORMATOS_PORTADA.md)
  reúne los 15 formatos, cupos y capturas de la portada aprobada. Esas capturas
  documentan las diferencias entre formatos de home; las páginas completas se
  consultan en el navegador y no requieren capturas versionadas por rutina.
- En una jornada habitual, Apertura encabeza la home y AHORA ocupa su lateral
  en desktop. EN VIVO se reserva para coberturas extraordinarias. Apertura usa
  un titular de 22 px en mobile y de 32 px desde 1024 px, entre Principal +
  cuatro y EN VIVO, y muestra la misma firma en ambos anchos. Las miniaturas
  desktop de Política, Sociedad y Crimen miden 112 × 112 px. [Catálogo de formatos](./CATALOGO_FORMATOS_PORTADA.md)
- La estructura, el look and feel y la
  [paleta cromática vigente](./DESIGN.md#paleta-cromática-vigente) de `/` son la
  referencia actual. Incluyen logo UNO
  `#4298d4` sin halo en todas las rutas, header mobile `#0b1320` en todo el
  sitio, carbón `#111827` en el marco de la home mobile, titulares
  `#111827` y bajadas `#374151` sobre tarjetas claras en ambos anchos, MAM
  `#111827` en `/` desktop. Los
  indicadores editoriales y «SUSCRIBITE» usan `#ef4444`; «LIVE» sobre blanco
  usa el rojo textual `#dc2626`.
  Aplicar la paleta según el uso de cada color al diseñar las páginas pendientes.
- La [portada de sección genérica](./PORTADA_SECCION.md) comparte contenidos en
  ambos anchos, con composición 8/4 y anuncios de muestra en desktop, y una
  lista vertical con fotos 4:3 de 120 × 90 px a la derecha en mobile. La nota
  principal aparece solo en la primera página; las páginas siguientes conservan
  el cabezal, diez notas y la paginación. La primera página mobile muestra un
  anuncio de muestra de 300 × 250 px entre la principal y el listado. En mobile,
  comparte con `/` el carbón
  `#111827` del marco, el header `#0b1320`, los titulares `#111827` y
  la bajada `#374151`; el cabezal de sección conserva el azul `#1c69a8`. El
  rótulo «Nombre sección» sigue siendo un marcador de la maqueta.
- La [portada de Ovación](./DEPORTES.md) amplía el panel deportivo aprobado de
  la home en una página completa. Desktop tiene una primera página con apertura
  8/4 y una segunda con doce cards en tres columnas. Falta diseñar la versión
  mobile; la composición actual allí es provisoria. Los titulares,
  fotografías, firmas, anuncio, «Más leídas» y posiciones son muestras; la
  agenda es un widget externo de DataFactory.
- Stitch contiene una pantalla de **portada desktop**, útil como referencia
  visual. No contiene diseños de las páginas pendientes. Cuando difieran, las
  decisiones aprobadas e implementadas en `/` prevalecen sobre esa referencia.
- La home conserva muestras deliberadas: el gráfico interactivo responsive aún
  no existe; mobile reserva su espacio y desktop muestra temporalmente el video
  de Nepal. El espacio de juegos muestra Sudoku en mobile y una reserva en
  desktop. Estas muestras no definen el producto final de gráficos o juegos.
- Los textos y fotografías editoriales son de muestra. MAM consume una playlist
  pública; Shorts y algunos widgets dependen de servicios externos. No presentar
  los datos ficticios como hechos ni las interacciones visuales como funciones
  de producción.
- Los bloques editoriales de la home cargan fotos desde `public/fotos-muestra/home/`.
  En [la selección editorial](./app/content/editorial-photos.ts) figuran la
  procedencia y el texto alternativo. Si falta el video de Senatus, una foto
  local conserva la pieza de análisis y la encuesta sigue visible.
- En todas las pruebas de páginas editoriales, los títulos y bajadas se alternan
  desde `app/content/typography-calibration.ts`, según la
  [regla de diseño](./DESIGN.md#títulos-y-bajadas-para-todas-las-pruebas).
- La franja de servicios desktop del header compartido quedó aprobada con
  clima, cruce a Chile, dólar oficial, Merval, riesgo país, fecha y enlace en
  vivo, en ese orden y con separación uniforme. Los valores de clima, mercado,
  fecha y cruce son muestras fijas, no datos en tiempo real. La composición y
  su comportamiento responsive están en [DESIGN.md](./DESIGN.md#responsive-y-composición).

## Pendientes posteriores al diseño

Estos asuntos no bloquean el diseño de las páginas del inventario y requieren
una definición propia antes de producir el sitio:

- Reconstrucción por el proveedor del CMS, con su modelo de contenido, interfaz
  editorial, integraciones, autenticación y tecnología por acordar. El catálogo
  de portada conserva los **acuerdos editoriales existentes** para esa etapa;
  esta revisión no agrega requisitos técnicos del CMS.
- Contenido real para branded, anuncios nativos, gráfico interactivo y producto
  de juegos. La maqueta conserva fuentes y reservas temporales.
- Revisión del audio inicial de Shorts en iOS, contraste de algunos rótulos
  auxiliares y refinamientos opcionales del modal. Los antecedentes y motivos
  están en la [bitácora histórica](./archivo/2026-10-26/PROGRESS.md).

## Cómo mantener este archivo

Al cerrar un tramo de diseño, actualizar el estado de la pantalla, su decisión
aprobada y el enlace a la especificación visual correspondiente. Registrar aquí
solo cambios que otra persona necesite entender antes de continuar: decisiones,
restricciones y asuntos abiertos. Los ajustes menores y la secuencia de commits
pertenecen a Git. Si una decisión reemplaza otra, mantener vigente solo la nueva
y conservar el razonamiento anterior en el archivo histórico o en Git.

Las reglas operativas para agentes están en [AGENTS.md](./AGENTS.md). No crear
worktrees para este proyecto.
