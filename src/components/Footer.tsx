import React from 'react'
import { Heart, MessageCircle } from 'lucide-react'
import { COMMUNITY_CONFIG } from '../constants/categories'

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white/60 backdrop-blur-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          {/* Marca y eslogan */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-xl">🎲</span>
              <span className="font-extrabold text-lg text-slate-900">
                {COMMUNITY_CONFIG.name}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                Bogotá
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
              {COMMUNITY_CONFIG.subtitle} Una comunidad +18 para conocer gente, salir de la rutina y armar parches reales.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-slate-600">
            <a
              href={COMMUNITY_CONFIG.whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 hover:underline"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp de la Comunidad</span>
            </a>

            <a
              href="#nuevo-por-aqui"
              className="hover:text-purple-600 transition-colors"
            >
              ¿Cómo funciona?
            </a>
          </div>
        </div>

        {/* Separador */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <div className="flex items-center gap-1">
            <span>Hecho con</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>para Bogotá • {new Date().getFullYear()}</span>
          </div>
          <div>{COMMUNITY_CONFIG.slogan}</div>
        </div>
      </div>
    </footer>
  )
}
