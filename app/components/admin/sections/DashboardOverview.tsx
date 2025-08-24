export default function DashboardOverview() {
  const stats = [
    {
      title: 'Total Usuarios',
      value: '1,234',
      change: '+12%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      )
    },
    {
      title: 'Barberías Activas',
      value: '89',
      change: '+5%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      title: 'Reservas Hoy',
      value: '156',
      change: '+23%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: 'Ingresos Mensuales',
      value: '$45,678',
      change: '+8%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      )
    }
  ];

  const recentActivities = [
    {
      action: 'Nuevo usuario registrado',
      user: 'Juan Pérez',
      time: 'Hace 5 minutos',
      type: 'user'
    },
    {
      action: 'Barbería aprobada',
      user: 'Cortes & Estilos',
      time: 'Hace 15 minutos',
      type: 'barberia'
    },
    {
      action: 'Reserva cancelada',
      user: 'María García',
      time: 'Hace 1 hora',
      type: 'reserva'
    },
    {
      action: 'Pago procesado',
      user: 'Carlos López',
      time: 'Hace 2 horas',
      type: 'pago'
    }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header - Responsive */}
      <div className="hidden md:block">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Bienvenido al panel de administración de BarberExpress</p>
      </div>

      {/* Stats Grid - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm font-medium text-gray-600 truncate">{stat.title}</p>
                <p className="text-lg md:text-2xl font-bold text-gray-900 truncate">{stat.value}</p>
              </div>
              <div className="p-2 md:p-3 bg-gray-50 rounded-lg flex-shrink-0 ml-3">
                {stat.icon}
              </div>
            </div>
            <div className="mt-3 md:mt-4 flex items-center">
              <span className={`text-xs md:text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
              <span className="text-xs md:text-sm text-gray-600 ml-2 hidden sm:inline">vs mes anterior</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activities - Responsive */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 md:p-6 border-b border-gray-200">
          <h2 className="text-base md:text-lg font-semibold text-gray-900">Actividad Reciente</h2>
        </div>
        <div className="p-4 md:p-6">
          <div className="space-y-3 md:space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 md:space-x-4">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  activity.type === 'user' ? 'bg-blue-500' :
                  activity.type === 'barberia' ? 'bg-green-500' :
                  activity.type === 'reserva' ? 'bg-purple-500' : 'bg-yellow-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{activity.action}</p>
                  <p className="text-sm text-gray-600 truncate">{activity.user}</p>
                </div>
                <span className="text-xs md:text-sm text-gray-500 flex-shrink-0">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions - Responsive */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 md:p-6">
        <h2 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          <button className="p-3 md:p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left">
            <div className="flex items-center space-x-2 md:space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-gray-900 text-sm md:text-base truncate">Agregar Usuario</p>
                <p className="text-xs md:text-sm text-gray-600 truncate">Crear nuevo usuario</p>
              </div>
            </div>
          </button>

          <button className="p-3 md:p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-left">
            <div className="flex items-center space-x-2 md:space-x-3">
              <div className="p-2 bg-green-100 rounded-lg flex-shrink-0">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-gray-900 text-sm md:text-base truncate">Aprobar Barbería</p>
                <p className="text-xs md:text-sm text-gray-600 truncate">Revisar solicitudes</p>
              </div>
            </div>
          </button>

          <button className="p-3 md:p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors text-left sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2 md:space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg flex-shrink-0">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-gray-900 text-sm md:text-base truncate">Ver Reportes</p>
                <p className="text-xs md:text-sm text-gray-600 truncate">Analizar datos</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
