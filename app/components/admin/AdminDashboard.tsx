'use client';

import { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import DashboardOverview from './sections/DashboardOverview';
import UsersManagement from './sections/UsersManagement';
import BarberiasManagement from './sections/BarberiasManagement';
import ReservasManagement from './sections/ReservasManagement';
import ConfiguracionManagement from './sections/ConfiguracionManagement';

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'users':
        return <UsersManagement />;
      case 'barberias':
        return <BarberiasManagement />;
      case 'reservas':
        return <ReservasManagement />;
      case 'configuracion':
        return <ConfiguracionManagement />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar - Responsive */}
      <AdminSidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      {/* Main Content - Responsive */}
      <div className="flex-1 overflow-auto">
        {/* Mobile Header */}
        <div className="md:hidden bg-white shadow-sm border-b border-gray-200 p-4">
          <h1 className="text-xl font-semibold text-gray-900">
            {activeSection === 'dashboard' && 'Dashboard'}
            {activeSection === 'users' && 'Gestión de Usuarios'}
            {activeSection === 'barberias' && 'Gestión de Barberías'}
            {activeSection === 'reservas' && 'Gestión de Reservas'}
            {activeSection === 'configuracion' && 'Configuración'}
          </h1>
        </div>
        
        {/* Content Area */}
        <div className="p-4 md:p-6">
          {renderSection()}
        </div>
      </div>
    </div>
  );
}
