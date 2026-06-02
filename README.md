# Heroes App

Aplicación SPA para explorar, buscar y gestionar superhéroes y villanos. Construida con React 19 y conectada al backend [heroes-backend](../heroes-backend).

## Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| React | 19 | UI |
| TypeScript | 5.8 | Tipado estático |
| Vite | 7 | Bundler y dev server |
| React Router | 7 | Routing (hash-based) |
| TanStack Query | 5 | Server state y caché |
| Tailwind CSS | 4 | Estilos |
| Radix UI + shadcn/ui | — | Componentes accesibles |
| Vitest + Testing Library | 3 | Tests unitarios e integración |

## Funcionalidades

- **Home** — galería paginada de héroes con filtro por categoría
- **Detalle de héroe** — estadísticas completas (fuerza, inteligencia, velocidad, durabilidad)
- **Búsqueda avanzada** — filtros por nombre y fuerza mínima
- **Favoritos** — contexto global para guardar héroes favoritos
- **Admin** — sección de administración con layout independiente

## Requisitos previos

- Node.js 18+
- Backend corriendo en `http://localhost:3000` (ver [heroes-backend](../heroes-backend))

## Instalación y desarrollo

```bash
# 1. Clonar el repositorio
git clone <url-del-repo>
cd heroes-app

# 2. Crear el archivo de variables de entorno
cp .env.template .env

# 3. Instalar dependencias
npm install

# 4. Arrancar el servidor de desarrollo
npm run dev
```

La app estará disponible en `http://localhost:5173`.

## Variables de entorno

Copia `.env.template` como `.env` y ajusta los valores:

```env
VITE_API_URL=http://localhost:3000
```

## Scripts disponibles

```bash
npm run dev          # Servidor de desarrollo con HMR
npm run build        # Ejecuta tests, compila TypeScript y genera el build de producción
npm run preview      # Previsualiza el build de producción en local
npm run test         # Tests en modo watch
npm run test:ui      # Tests con interfaz visual (Vitest UI)
npm run coverage     # Informe de cobertura
npm run lint         # Linter con ESLint
```

> El comando `build` incluye la suite de tests como paso previo. El build falla si algún test no pasa.

## Tests

El proyecto incluye **49 tests** organizados junto al código que prueban:

- Acciones de datos (`get-hero`, `get-heroes-by-page`, `get-summary`, `search`)
- Hooks personalizados (`usePaginatedHero`, `useHeroSummary`)
- Componentes (`HeroStats`, `CustomPagination`, `SearchControls`)
- Contextos (`FavoriteHeroContext`)
- Páginas (`HomePage`, `SearchPage`)
- Router (`appRouter` con redirecciones y rutas anidadas)

```bash
npm run test        # Modo watch
npm run coverage    # Con informe de cobertura
```

## Estructura del proyecto

```
src/
├── admin/              # Layout y página de administración
├── components/
│   ├── custom/         # Componentes reutilizables (paginación, menú, breadcrumbs)
│   └── ui/             # Componentes shadcn/ui (button, card, input…)
├── heroes/
│   ├── actions/        # Llamadas a la API (funciones puras, testeables)
│   ├── api/            # Configuración de axios
│   ├── components/     # Componentes específicos de héroes
│   ├── context/        # Contexto de favoritos
│   ├── hooks/          # Hooks con TanStack Query
│   ├── layouts/        # Layout principal con navegación
│   ├── pages/          # Páginas: home, hero, search
│   └── types/          # Interfaces y tipos TypeScript
├── router/             # Configuración de React Router
└── lib/                # Utilidades (cn helper)
```
