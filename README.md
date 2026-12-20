# UNO 2026 — Prototipo de rediseño de Diario UNO

Prototipo responsive de `diariouno.com.ar`. El **look and feel y la estructura
de la portada `/` están aprobados**. La portada de sección genérica
también tiene diseño aprobado en mobile y desktop. Quedan por diseñar detalles
de nota y otras páginas públicas; el
[inventario vigente](./PROGRESS.md#inventario-de-pantallas) registra su estado.
Más adelante, el proveedor del CMS reconstruirá el producto en su propia
tecnología. Este repositorio es una referencia de diseño, no una implementación
de producción ni una especificación del stack del proveedor.

## Handoff para los equipos

La primera entrega reúne la home y la portada de sección general. Cada
recorrido indica qué revisar en el prototipo, dónde están las reglas de
diseño y cómo leer los ejemplos de datos.

- **Dos al Cubo** para implementar la web en mobile y desktop. [Recorrido web](./HANDOFF.md#dos-al-cubo--web)
- **React Native** para implementar las pantallas mobile de la app. [Recorrido mobile](./HANDOFF.md#react-native--app-mobile)
- **Datos de presentación** para consultar los campos y ejemplos de los
  bloques. [Fichas](./HANDOFF.md#datos-de-presentación-de-la-home) · [Ejemplos JSON](./docs/ejemplos-handoff.json)

## Rutas actuales

| Ruta | Estado |
|---|---|
| `/` | Portada aprobada en mobile y desktop. Composición editorial 8/4 desde 1024 px. |
| `/detalle-nota` | Borrador revisable de nota común. |
| `/portada-seccion` | Portada de sección genérica aprobada en mobile y desktop; [ficha visual](./PORTADA_SECCION.md). |
| `/deportes` | Propuesta de portada de Ovación: desktop en calibración; falta diseñar mobile. [Ficha visual](./DEPORTES.md). |

Las otras páginas del inventario aún no tienen ruta propia. Las antiguas
`/desktop`, `/desktop2` y `/opcion-2` fueron retiradas.

## Requisitos y arranque

- Node.js 20.9.0 o superior
- npm

```bash
npm ci
npm run dev
```

El servidor de desarrollo usa `http://localhost:3000`. No iniciar una segunda
instancia si ya hay una en ejecución.

## Variables de entorno

En una instalación nueva, usar [`.env.example`](./.env.example) como
plantilla para `.env.local` en la raíz del proyecto y completar las claves
disponibles.

| Variable | Uso en el prototipo | Si falta |
|---|---|---|
| `NEXT_PUBLIC_PEXELS_API_KEY` | Videos de EN VIVO, Branded y Senatus | EN VIVO y Branded se omiten. Senatus muestra una foto de respaldo. |
| `NEXT_PUBLIC_YOUTUBE_API_KEY` | Playlist de Shorts | Shorts se omite. |

Las fotos de la home y de la sección general se sirven desde
`public/fotos-muestra/home/`. MAM consulta una playlist pública. Los servicios
de Pexels y YouTube devuelven listas vacías ante falta de clave o fallo de red.
El prototipo omite los módulos que se quedan sin contenido disponible.
Guardar las claves en `.env.local`, que queda fuera de Git. Reiniciar el
servidor tras cambiar las variables.

## Comandos

```bash
npm run dev      # desarrollo
npx tsc --noEmit # tipos
npm run build    # build de producción
npm run start    # servir el build
```

## Documentación

Leer en este orden al retomar el trabajo:

1. [PROGRESS.md](./PROGRESS.md): estado vigente e inventario de pantallas.
2. [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md): propósito, etapas, rutas y
   arquitectura del prototipo.
3. Este README: instalación, variables y comandos.
4. [DESIGN.md](./DESIGN.md) antes de trabajar en la interfaz: lenguaje visual
   aprobado y guía general para páginas nuevas.

Además:

- [tokens.json](./tokens.json): colores, tipografía editorial, anchos, márgenes,
  separaciones, bordes redondeados y sombras de las pantallas aprobadas.
- [CATALOGO_FORMATOS_PORTADA.md](./CATALOGO_FORMATOS_PORTADA.md): 15 formatos,
  capturas y acuerdos editoriales de la portada para el futuro traspaso.
- [PORTADA_SECCION.md](./PORTADA_SECCION.md): composición, medidas y alcance
  funcional de la portada de sección genérica aprobada.
- [DEPORTES.md](./DEPORTES.md): composición y alcance propuestos para la
  portada de Ovación.
- [AGENTS.md](./AGENTS.md): reglas operativas para agentes, incluida la
  prohibición de worktrees.
- [BROWSER_TESTING.md](./BROWSER_TESTING.md): uso del Chrome compartido. Para
  pruebas del proyecto, no abrir navegadores alternativos.
- [Índice de docs](./docs/README.md): ubicación de las guías vigentes y las
  capturas de los formatos de home.
- [Archivo histórico](./archivo/2026-10-26/README.md): decisiones y
  etapas anteriores, incluidas rutas retiradas. No es una guía vigente.

## Stack del prototipo

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Swiper
