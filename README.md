# 🎲 Random Plans Bogotá

> **"Caos organizado 🎲"**  
> Planes reales para gente real en Bogotá. Comunidad +18 para conocer gente nueva, salir de la rutina y hacer planes que normalmente no harías solo.

Aplicación web moderna, responsive (mobile-first) y de alto rendimiento creada con **React 19**, **Vite**, **TypeScript**, **Tailwind CSS v4** y **Lucide React**, lista para desplegar en **Vercel**.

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

5. **Ejecutar análisis de linter**:
   ```bash
   npm run lint
   ```

---

## ☁️ Despliegue en Vercel

El proyecto ya cuenta con el archivo `vercel.json` configurado para gestionar las rutas SPA (`/` y `/admin`).

### Opción 1: Conectar Repositorio en Vercel
1. Sube este proyecto a tu repositorio de GitHub / GitLab.
2. Entra a [vercel.com](https://vercel.com) y pulsa **"Add New Project"**.
3. Selecciona tu repositorio.
4. Vercel detectará automáticamente **Vite** como framework:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Haz clic en **Deploy**. ¡Listo!

### Opción 2: Usar Vercel CLI
```bash
npm i -g vercel
vercel
```

---

## 🔌 Conexión Futura a Base de Datos (Supabase / Firebase)

La capa de datos está completamente **desacoplada** de los componentes en `src/services/eventsService.ts` mediante el patrón repositorio:

```
Componentes UI (Calendar, EventCard, AdminDashboard)
                         │
                         ▼
             src/services/eventsService.ts
                         │
        ┌────────────────┴────────────────┐
        ▼                                 ▼
localStorage (Actual)            Supabase / Firebase (Futuro)
```

Para conectar Supabase o Firebase en el futuro:
1. Instala el cliente correspondiente (ej. `@supabase/supabase-js` o `firebase`).
2. Edita `src/services/eventsService.ts` y reemplaza la lectura/escritura de `localStorage` por las consultas a tu base de datos:

```ts
// Ejemplo con Supabase:
async getEvents(): Promise<PlanEvent[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('date', { ascending: true })
  
  if (error) throw error
  return data as PlanEvent[]
}
```

¡Toda la interfaz continuará funcionando exactamente igual sin tener que cambiar un solo componente!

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
└── vite.config.ts                   # Configuración de Vite con Tailwind CSS
```
