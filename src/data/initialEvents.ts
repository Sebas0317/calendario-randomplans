import type { PlanEvent } from '../types'
import { COMMUNITY_CONFIG } from '../constants/categories'

export const INITIAL_EVENTS: PlanEvent[] = [
  // --- PLANES PENDIENTES ---
  {
    id: 'plan-altillo-cafe',
    title: 'Altillo Café con los del Norte ☕🍰',
    category: 'Social',
    status: 'Confirmado',
    date: '2026-09-19',
    time: '16:00',
    location: 'Altillo Café - Usaquén / Norte de Bogotá',
    description: 'Parche de sábado por la tarde para tomar café, charlar y conocer gente de la comunidad, especialmente convocado con los del norte de Bogotá.',
    extraInfo: 'Punto de encuentro directo en el café. Cada quien paga su consumo individual. ¡Gran ambiente para hablar y conectar!',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80',
    link: COMMUNITY_CONFIG.whatsappGroupUrl,
    createdAt: '2026-09-14T10:00:00Z',
  },
  {
    id: 'plan-ciclovia-20',
    title: 'Ciclovía Dominical por Bogotá 🚲⚡',
    category: 'Ciclismo',
    status: 'Confirmado',
    date: '2026-09-20',
    time: '08:30',
    location: 'Punto de encuentro: Cra 7ma con Calle 72, Bogotá',
    description: 'Rodada clásica de domingo por la ciclovía bogotana. Ritmo relajado apto para todos los niveles, ideal para hacer deporte y hablar.',
    extraInfo: 'Revisar frenos y llantas antes. Casco recomendado y buen jugo o hidratación en el camino.',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1000&q=80',
    link: COMMUNITY_CONFIG.whatsappGroupUrl,
    createdAt: '2026-09-14T11:00:00Z',
  },

  // --- PLANES PASADOS ---
  {
    id: 'plan-museo-nacional',
    title: 'Salida Nocturna al Museo Nacional 🏛️🎨',
    category: 'Social',
    status: 'Finalizado',
    date: '2026-09-12',
    time: '18:30',
    location: 'Museo Nacional de Colombia - Cra 7 # 28-66, Centro de Bogotá',
    description: 'Recorrido cultural nocturno por las salas del Museo Nacional y caminata con la comunidad por el centro.',
    extraInfo: '¡Excelente asistencia y ambiente genial conociendo el patrimonio histórico de la ciudad!',
    image: '/images/museo-nacional/museo-1.jpeg',
    images: [
      '/images/museo-nacional/museo-1.jpeg'
    ],
    link: COMMUNITY_CONFIG.whatsappGroupUrl,
    createdAt: '2026-09-08T12:00:00Z',
  },
  {
    id: 'plan-tacos-16',
    title: 'Salida a Comer Tacos (¡Fuimos 16!) 🌮🇲🇽',
    category: 'Comida',
    status: 'Finalizado',
    date: '2026-09-11',
    time: '19:30',
    location: 'Taquería en Chapinero, Bogotá',
    description: 'Salida del viernes pasado a comer tacos y tomar unas buenas chelas. ¡Gran parche, fuimos 16 personas conociéndonos y saliendo de la rutina!',
    extraInfo: 'Un éxito total de convocatoria. Tacos, nachos y risas hasta la noche.',
    image: '/images/tacos/tacos-1.jpeg',
    images: [
      '/images/tacos/tacos-1.jpeg',
      '/images/tacos/tacos-2.jpeg',
      '/images/tacos/tacos-3.jpeg'
    ],
    link: COMMUNITY_CONFIG.whatsappGroupUrl,
    createdAt: '2026-09-07T14:00:00Z',
  },
  {
    id: 'plan-cumple-steve',
    title: 'Cumpleaños de Steve 🎂🎉',
    category: 'Social',
    status: 'Finalizado',
    date: '2026-09-09',
    time: '20:00',
    location: 'Bar / Pub en Bogotá',
    description: 'Celebración comunitaria del cumpleaños de Steve. Polas, brindis y buena música para festejar entre amigos.',
    extraInfo: '¡Feliz cumpleaños Steve! Parche inolvidable con la banda de Random Plans.',
    image: '/images/cumple-steve/steve-1.jpeg',
    images: [
      '/images/cumple-steve/steve-1.jpeg',
      '/images/cumple-steve/steve-2.jpeg'
    ],
    link: COMMUNITY_CONFIG.whatsappGroupUrl,
    createdAt: '2026-09-05T10:00:00Z',
  },
  {
    id: 'plan-hamburguesas',
    title: 'Salida a Comer Hamburguesas 🍔🍟',
    category: 'Comida',
    status: 'Finalizado',
    date: '2026-09-05',
    time: '19:00',
    location: 'Restaurante de Hamburguesas - Bogotá',
    description: 'Parche gastronómico para arrancar septiembre comiendo unas buenas hamburguesas artesanales y conociendo nuevas personas.',
    extraInfo: 'Primer plan de comida de septiembre con gran energía de la comunidad.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80',
    link: COMMUNITY_CONFIG.whatsappGroupUrl,
    createdAt: '2026-09-01T12:00:00Z',
  },
]
