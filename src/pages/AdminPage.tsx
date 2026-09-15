import React from 'react'
import { useEvents } from '../hooks/useEvents'
import { AdminDashboard } from '../components/Admin/AdminDashboard'

export const AdminPage: React.FC = () => {
  const {
    events,
    loading,
    createEvent,
    updateEvent,
    deleteEvent,
    resetToDefaults,
  } = useEvents()

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm font-bold text-slate-500">Cargando panel de administración...</p>
      </div>
    )
  }

  return (
    <AdminDashboard
      events={events}
      onCreateEvent={createEvent}
      onUpdateEvent={updateEvent}
      onDeleteEvent={deleteEvent}
      onResetDefaults={resetToDefaults}
    />
  )
}
