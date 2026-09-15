import React from 'react'
import { MessageCircle, Heart, Users, Sparkles, MapPin } from 'lucide-react'
import { COMMUNITY_CONFIG } from '../constants/categories'

export const NewHereSection: React.FC = () => {
  return (
    <section
      id="nuevo-por-aqui"
      className="my-10 relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-700 via-indigo-700 to-pink-600 text-white p-6 sm:p-8 lg:p-10 shadow-lg shadow-purple-900/15"
    >
      {/* Elementos decorativos de fondo */}
      <div className="absolute -top-16 -right-16 w-60 h-60 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-60 h-60 bg-pink-500/20 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl">
        {/* Badge superior */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-xs text-white border border-white/20 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
          <span>¿Nuevo por aquí?</span>
        </div>

        {/* Título y descripción principal */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white mb-3">
          Random Plans Bogotá 🎲
        </h2>
        
        <p className="text-base sm:text-lg text-purple-100 font-medium leading-relaxed mb-6">
          Random Plans es una comunidad <span className="font-bold text-white">+18 de Bogotá</span> para conocer gente nueva, salir de la rutina y hacer planes que normalmente no harías solo.
        </p>

        {/* Pilares / Razones para unirse */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
            <Users className="w-6 h-6 text-pink-300 mb-2" />
            <div className="font-bold text-sm text-white mb-1">Gente real</div>
            <div className="text-xs text-purple-100 leading-snug">
              Cero poses ni agendas corporativas. Ven solo o con amigos, aquí todos son bienvenidos.
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
            <Heart className="w-6 h-6 text-yellow-300 mb-2" />
            <div className="font-bold text-sm text-white mb-1">Cero compromiso</div>
            <div className="text-xs text-purple-100 leading-snug">
              Asiste a los planes que te gusten, cuando puedas y tengas tiempo. Sin cuotas ni ataduras.
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/15">
            <MapPin className="w-6 h-6 text-emerald-300 mb-2" />
            <div className="font-bold text-sm text-white mb-1">Toda Bogotá</div>
            <div className="text-xs text-purple-100 leading-snug">
              Desde cafecitos en Chapinero y ciclovía por la Séptima, hasta caminatas en cerros y pizza.
            </div>
          </div>
        </div>

        {/* Botón CTA principal */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={COMMUNITY_CONFIG.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl font-black text-sm sm:text-base text-purple-950 bg-white hover:bg-purple-50 shadow-md shadow-black/10 active:scale-95 transition-all"
          >
            <MessageCircle className="w-5 h-5 text-emerald-600 fill-emerald-600/20" />
            <span>Únete a la comunidad</span>
          </a>

          <span className="text-xs text-purple-200/90 text-center sm:text-left self-center">
            👋 Te sumas a nuestro grupo de WhatsApp en un solo clic.
          </span>
        </div>
      </div>
    </section>
  )
}
