import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MessageCircle, ShieldCheck, Sparkles } from 'lucide-react'
import { COMMUNITY_CONFIG } from '../constants/categories'

export const Header: React.FC = () => {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Logo y Eslogan */}
        <Link
          to="/"
          className="group flex items-center gap-3 transition-transform active:scale-95"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500 flex items-center justify-center text-xl sm:text-2xl shadow-md shadow-purple-500/20 group-hover:rotate-6 transition-transform">
            🎲
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-purple-700 via-indigo-600 to-pink-600 bg-clip-text text-transparent">
                Random Plans
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700 border border-purple-200">
                Bogotá
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-500 flex items-center gap-1">
              <span>{COMMUNITY_CONFIG.slogan}</span>
            </p>
          </div>
        </Link>

        {/* Acciones principales */}
        <div className="flex items-center gap-2 sm:gap-3">
          {!isAdmin ? (
            <>
              <a
                href="#nuevo-por-aqui"
                className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-purple-700 hover:bg-purple-50 rounded-xl transition-colors"
              >
                <Sparkles className="w-4 h-4 text-purple-600" />
                ¿Nuevo por aquí?
              </a>

              <a
                href={COMMUNITY_CONFIG.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 shadow-sm shadow-emerald-500/25 active:scale-95 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span className="hidden xs:inline">Únete a la comunidad</span>
                <span className="xs:hidden">WhatsApp</span>
              </a>

              <Link
                to="/admin"
                className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-slate-500 hover:text-purple-600 hover:bg-slate-100 border border-slate-200 transition-colors"
                title="Panel de Administración"
              >
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            </>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all"
            >
              <span>← Volver al Calendario</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
