# Portafolio Personal — React + TypeScript

Aplicación de portafolio personal construida con **React 19 + TypeScript + Vite**.

## Requisitos cumplidos

| Requisito | Implementación |
|---|---|
| Iniciar sesión / Registrarse | `AuthContext` (registro y login simulados, con hash SHA-256 y persistencia en `localStorage`) + páginas `Login` / `Register` |
| Ver proyectos personales (imágenes, video, código) | `data/projects.ts` + `ProjectDetail.tsx` con `Carousel` para media y `Tabs` para código/stack/resultados |
| Gráficos / Charts | `components/Charts.tsx` (Recharts): barras, pie y línea, en `Dashboard.tsx` |
| Tabs / Accordion | `components/Tabs.tsx` (detalle de proyecto) y `components/Accordion.tsx` (FAQ en Home) |
| Carousel / Slider | `components/Carousel.tsx` (swipe táctil, flechas, autoplay, dots) |
| Navbar | `components/Navbar.tsx` (responsive, resalta ruta activa, cambia según sesión) |
| Footer | `components/Footer.tsx` |

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

Para generar el build de producción:

```bash
npm run build
npm run preview
```

## Estructura

```
src/
  components/     Navbar, Footer, Carousel, Tabs, Accordion, Charts, ProjectCard
  context/        AuthContext (registro/login/logout)
  data/           projects.ts (proyectos), stats.ts (datos para los charts)
  pages/          Home, Projects, ProjectDetail, Login, Register, Dashboard
  routes/         ProtectedRoute (protege /dashboard)
  styles/         theme.css (variables de diseño, fuentes, reset)
```

## Notas importantes sobre la autenticación

Este proyecto **no tiene backend**. El registro/login funciona 100% en el navegador:

- Los usuarios se guardan en `localStorage` bajo la clave `portfolio_users_v1`.
- Las contraseñas se hashean con SHA-256 (`crypto.subtle.digest`) antes de guardarse,
  así que nunca quedan en texto plano — **pero esto no es un hash apto para producción**
  (no tiene salt ni es resistente a ataques de fuerza bruta como bcrypt/argon2).
- La sesión activa se guarda en `portfolio_session_v1`.

**Para producción real** deberías:
1. Reemplazar `AuthContext` con llamadas a una API real (Node/Express, Supabase Auth, etc.).
2. Hashear contraseñas del lado del servidor con bcrypt o argon2 + salt.
3. Usar cookies `httpOnly` o JWT de corta duración en vez de `localStorage` para la sesión.

Dado tu interés en seguridad, este es un buen próximo paso natural: sustituir este
módulo de auth simulado por uno real sin tocar el resto de la app, ya que todos los
componentes solo dependen del hook `useAuth()`.

## Personalización

Los proyectos de ejemplo en `data/projects.ts` están basados en tus proyectos reales
(Bifurlab, Whole Import, tesis de aislamiento de microfrontends). Reemplaza las URLs
de `picsum.photos` por tus propias imágenes/capturas y el video de ejemplo por tus
propios clips cuando estén listos.

## Librerías clave

- `react-router-dom` — enrutamiento y rutas protegidas
- `recharts` — gráficos (barras, pie, línea)
- Carousel, Tabs y Accordion son componentes propios (sin dependencias externas)
  para mantener el bundle ligero y el comportamiento 100% controlado.
