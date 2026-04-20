# Landing Multi-Cliente con Astro

Base multipagina para restaurantes, lista para GitHub y deploy en Vercel.

## Estructura principal

- `src/content/clients/`: contenido por cliente (branding, menu, sucursales, promociones)
- `src/pages/clientes/[cliente]/`: rutas multipagina por cliente
- `src/components/ClientShell.astro`: layout de navegacion y footer reusable
- `src/layouts/Layout.astro`: metadatos y estructura HTML base

## Cliente inicial incluido

- `tacos-monterrey`
- Rutas generadas:
  - `/clientes/tacos-monterrey/`
  - `/clientes/tacos-monterrey/menu/`
  - `/clientes/tacos-monterrey/sucursales/`
  - `/clientes/tacos-monterrey/promociones/`
  - `/clientes/tacos-monterrey/contacto/`

## Comandos

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

## Como agregar un nuevo cliente

1. Crear un archivo en `src/content/clients/` con su data (slug, menu, contacto, etc.).
2. Importarlo y agregarlo al arreglo `clients` en `src/content/clients/index.ts`.
3. Ejecutar `npm run build` para verificar rutas estaticas.

## Deploy en Vercel

1. Subir este directorio a un repositorio GitHub.
2. En Vercel, importar el repo.
3. Framework preset: `Astro` (se detecta automaticamente).
4. Build command: `npm run build`.
5. Output directory: `dist`.
