# User Dashboard

Dashboard de usuarios desarrollado con Next.js, React y TypeScript, aplicando principios de renderizado declarativo, componentes puros y manejo de estado.

## Tecnologías

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Bun
- ESLint

## Funcionalidades

- Listado de usuarios.
- Búsqueda por nombre.
- Filtro por usuarios activos e inactivos.
- Indicadores generales de usuarios.
- Componentes reutilizables.
- Diseño responsive.

## Conceptos aplicados

- Renderizado declarativo.
- Componentes puros.
- Flujo unidireccional de datos.
- Estado local.
- Estado derivado.
- Tipado estricto.
- Separación de responsabilidades.
- Server Components y Client Components.

## Instalación

```bash
bun install
bun run dev
```

## Verificación de calidad

```bash
bunx tsc --noEmit
bunx eslint .
bun run build
```

## Limitaciones actuales

- Los datos provienen de un arreglo estático.
- No existe integración con una API.
- No existe persistencia de datos.
- No cuenta con paginación.
- No cuenta con autenticación.
- No cuenta con pruebas automatizadas.

## Estado del proyecto

Primera etapa de desarrollo completada.
