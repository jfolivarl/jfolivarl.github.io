# jfolivarl.github.io

Web personal y portfolio técnico de [Juan Felipe Olivar Londoño](https://jfolivarl.github.io/), hecho con SvelteKit, Paraglide JS (`es` / `en` / `it`) y desplegado como sitio estático en GitHub Pages.

## Desarrollo

```bash
pnpm install
pnpm dev
```

Para comprobar tipos y generar el build estático en `build/`:

```bash
pnpm check
pnpm build
```

Si se publica bajo un subpath en GitHub Pages (en lugar de un repo `*.github.io`), pasa `BASE_PATH`:

```bash
BASE_PATH=/subpath pnpm build
```

## Contenido e idiomas

- Los textos en Español, Inglés e Italiano están en `messages/{es,en,it}.json` (Paraglide JS).
- La estructura de proyectos, stack, trayectoria y enlaces de tecnologías vive en `src/lib/data/`.
- El despliegue a GitHub Pages se lanza automáticamente al hacer push a `main` mediante `.github/workflows/deploy.yml`.
