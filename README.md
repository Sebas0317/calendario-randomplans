<div align="center">

# 🎲 Random Plans Bogotá

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?logo=vercel&logoColor=white)](https://calendario-randomplans.vercel.app)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Realtime-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Tests](https://img.shields.io/badge/Vitest-8_passing-10b981?logo=vitest&logoColor=white)](#pruebas-y-calidad)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](LICENSE)

> **"Caos organizado 🎲"**  
> Planes reales para gente real en Bogotá. Comunidad +18 para conocer gente nueva, salir de la rutina y hacer planes que normalmente no harías solo.

**[Ver Demo en Vivo](https://calendario-randomplans.vercel.app)** · [Características](#-características-principales) · [Inicio Rápido](#-inicio-rápido-en-local) · [Persistencia y Supabase](#-persistencia-dual-supabase--localstorage) · [Pruebas](#pruebas-y-calidad)

</div>

Aplicación web moderna, responsive (mobile-first) y de alto rendimiento creada con **React 19**, **Vite 8**, **TypeScript**, **Tailwind CSS v4**, **Supabase** y **Lucide React**, desplegada en **Vercel**.

---

## ✨ Características Principales

### 📱 Experiencia Pública (`/`)
- **Comprensible en < 10 segundos**: Un visitante entiende de inmediato qué es la comunidad, qué planes hay, cuándo y dónde son, y cómo unirse.
- **Resumen Rápido (QuickStats)**:
  - Contador de próximos planes activos
  - Planes de esta semana (próximos 7 días)
  - Total de actividades del mes
- **Sección "¿Nuevo por aquí?"**:
  - Explicación clara de la filosofía +18 en Bogotá (gente real, sin compromisos ni ataduras, planes por toda la ciudad).
  - Botón directo **"Únete a la comunidad"** con enlace configurable a WhatsApp.
- **Filtros Dinámicos**:
  - Filtro por categorías: ⚽ Deportes, 🎮 Gaming, 🍔 Comida, 🎬 Cine, 🚲 Ciclismo, 🥾 Caminatas, 🎵 Música, 🎉 Social, 🎲 Otros.
  - Filtro rápido: **"📅 Próximos 7 días"**.
  - Buscador en tiempo real por nombre de plan, lugar o palabras clave.
- **Calendario Mensual Interactivo**:
  - Estilo Notion / Google Calendar moderno.
  - Navegación de meses y botón rápido para volver a **"Hoy"**.
  - Distinción visual por colores y emojis de cada categoría.
  - **Adaptación móvil inteligente**: En teléfonos se transforma en una vista ultra-cómoda con selector de días y agenda con tarjetas detalladas (sin números microscópicos ni casillas apretadas).
  - Conmutador de vista **Mes** y **Agenda** cronológica.
- **Sección "Próximos Planes"**:
  - Cuadrícula de tarjetas con fotos de portada, fecha y hora amigable (ej. *"Viernes 19 de septiembre · 7:00 PM"*), ubicación en Bogotá, estado y botón **"Ver plan"**.
- **Modal de Detalle (`EventModal`)**:
  - Portada del evento y badges de estado/categoría.
  - Fecha, hora y ubicación con enlace directo a **Google Maps**.
  - Descripción completa e información adicional / qué llevar.
  - Botón principal **"Unirme al plan"** (abre WhatsApp con mensaje personalizado listo para enviar).
  - Botón **"Compartir"** con soporte de Web Share API y copia de enlace.

### ⚙️ Panel de Administración (`/admin`)
- **Interfaz dedicada y limpia**: Separada visualmente del sitio público.
- **Gestión completa (CRUD)**:
  - Crear nuevo plan con formulario guiado.
  - Editar planes existentes.
  - Eliminar planes con diálogo de confirmación.
  - Selector rápido de estado en 1 clic (🟢 Confirmado, 🟡 Por confirmar, 🔴 Cancelado, ⚪ Finalizado).
  - Modificar fecha, hora, ubicación, categoría, imagen (con sugerencias listas) y enlace de WhatsApp.
- **Herramientas de Respaldo**:
  - **Exportar JSON**: Descarga una copia de seguridad con todos los eventos.
  - **Importar JSON**: Carga eventos desde cualquier archivo JSON.
  - **Restablecer Ejemplo**: Vuelve a cargar los datos semilla predeterminados.

---

## 🛠️ Stack Tecnológico

- **Frontend**: React 19, TypeScript
- **Bundler**: Vite 8
- **Estilos**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Iconografía**: Lucide React
- **Enrutamiento**: React Router DOM v7
- **Despliegue**: Vercel (con `vercel.json` para reescritura SPA)

---

## 🚀 Inicio Rápido en Local

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

3. **Compilar para producción**:
   ```bash
   npm run build
   ```

4. **Probar la versión compilada**:
   ```bash
   npm run preview
   ```

5. **Ejecutar pruebas unitarias y linter**:
   ```bash
   npm test
   npm run lint
   ```

---

## 🧪 Pruebas y Calidad

El proyecto incluye pruebas unitarias con **Vitest** (`src/utils/dateUtils.test.ts` y `src/services/eventsService.test.ts`) y análisis estático con **Oxlint**:

```bash
npm test      # 8 pruebas unitarias (fechas, calendario y CRUD/respaldo JSON)
npm run lint  # Oxlint sin errores ni advertencias
npm run build # Verificación estricta de TypeScript (tsc -b) + build de Vite
```

---

## ☁️ Despliegue en Vercel

El proyecto ya está desplegado en [calendario-randomplans.vercel.app](https://calendario-randomplans.vercel.app) y cuenta con `vercel.json` para reescritura SPA (`/` y `/admin`).

---

## 🔌 Persistencia Dual (Supabase + `localStorage`)

La capa de datos está completamente **desacoplada** en `src/services/eventsService.ts` mediante el patrón repositorio y opera en **modo dual automático**:

```text
Componentes UI (Calendar, EventCard, AdminDashboard)
                         │
                         ▼
             src/services/eventsService.ts
                         │
        ┌────────────────┴────────────────┐
        ▼                                 ▼
Supabase Realtime (si hay .env)    localStorage (fallback local)
```

### Variables de Entorno (opcionales para sincronización en la nube)

Copia `.env.example` a `.env` (o configúralas en **Vercel → Environment Variables**):

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key-aqui
```

Si no se configuran estas variables, la aplicación funciona de inmediato usando los eventos semilla y `localStorage`. El archivo [`.env.example`](.env.example) incluye el script SQL completo para crear la tabla `events` en Supabase.

---

## 📂 Estructura del Proyecto

```
├── public/
├── src/
│   ├── components/
│   │   ├── Admin/
│   │   │   ├── AdminDashboard.tsx   # Panel de control con CRUD, filtros y estadísticas
│   │   │   └── EventForm.tsx        # Formulario de creación/edición con presets
│   │   ├── Calendar.tsx             # Calendario mensual y vista agenda
│   │   ├── CalendarDay.tsx          # Celda interactiva de día
│   │   ├── CategoryFilter.tsx       # Filtros por categoría y próximos 7 días
│   │   ├── EmptyState.tsx           # Estado vacío amigable
│   │   ├── EventCard.tsx            # Tarjeta de plan
│   │   ├── EventModal.tsx           # Modal completo con WhatsApp y Google Maps
│   │   ├── Footer.tsx               # Pie de página y enlace a admin
│   │   ├── Header.tsx               # Navegación, logo y botón de WhatsApp
│   │   ├── NewHereSection.tsx       # Sección "¿Nuevo por aquí?"
│   │   ├── QuickStats.tsx           # Estadísticas rápidas de actividades
│   │   └── UpcomingEvents.tsx       # Sección de próximos planes
│   ├── constants/
│   │   └── categories.ts            # Metadatos de categorías, estados y enlaces
│   ├── data/
│   │   └── initialEvents.ts         # Eventos semilla de Bogotá (Tacos, Ciclovía, Fútbol, etc.)
│   ├── hooks/
│   │   └── useEvents.ts             # Hook reactivo de planes y mutaciones
│   ├── pages/
│   │   ├── AdminPage.tsx            # Página de administración
│   │   └── HomePage.tsx             # Página principal pública
│   ├── services/
│   │   └── eventsService.ts         # Servicio de datos desacoplado (localStorage / DB)
│   ├── types/
│   │   └── index.ts                 # Definiciones de TypeScript
│   ├── utils/
│   │   └── dateUtils.ts             # Utilidades de fecha y formato en español
│   ├── App.tsx                      # Enrutador y layout
│   ├── index.css                    # Configuración de Tailwind CSS v4
│   └── main.tsx                     # Punto de entrada de React
├── index.html                       # SEO, OpenGraph y favicon 🎲
├── package.json
├── tsconfig.json
├── vercel.json                      # Configuración de reescritura para Vercel SPA
├── vite.config.ts                   # Configuración de Vite con Tailwind CSS
└── LICENSE
```

---

## 👨‍💻 Autor y Licencia

**Juan Sebastián Sandoval** ([@Sebas0317](https://github.com/Sebas0317)) — Bogotá, Colombia.  
Distribuido bajo la [Licencia MIT](LICENSE).
