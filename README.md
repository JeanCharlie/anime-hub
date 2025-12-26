# Anime Game Hub - Monorepo

Monorepo para múltiples juegos de anime. Cada juego es una aplicación Next.js independiente.

## Estructura

```
anime-game-hub/
├── apps/
│   ├── hub/              # App principal (selector de juegos)
│   └── torre-anime/      # Juego Torre Anime
├── packages/             # Código compartido (futuro)
│   └── ui/              # Componentes comunes
└── turbo.json           # Configuración de Turborepo
```

## Tecnologías

- **Turborepo**: Build system y caching
- **Next.js 16**: Framework React
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **npm workspaces**: Gestión de dependencias

## Scripts

Desde la raíz del proyecto:

```bash
# Desarrollo de todas las apps
npm run dev

# Desarrollo de una app específica
npm run dev:torre-anime    # Puerto 3009
npm run dev:hub            # Puerto 3010

# Build de todas las apps
npm run build

# Lint de todas las apps
npm run lint
```

## Agregar un nuevo juego

1. Crear nueva carpeta en `apps/` (ej: `apps/adivina-personaje/`)
2. Inicializar como app Next.js independiente
3. Agregar entrada en `apps/hub/app/page.tsx`
4. Configurar puerto único en `package.json` del nuevo juego

## Deploy

Cada app puede desplegarse independientemente en Vercel:

- **Hub**: `hub.vercel.app` o `tu-dominio.com`
- **Torre Anime**: `torre-anime.vercel.app` o `tu-dominio.com/torre-anime`
