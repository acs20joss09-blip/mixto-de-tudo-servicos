
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  Wrench, 
  FileText, 
  Menu, 
  X,
  ClipboardCheck
} from 'lucide-react';
import { View, Client, Material, ServiceType, Budget } from './types';
import Dashboard from './components/Dashboard';
import ClientManager from './components/ClientManager';
import MaterialManager from './components/MaterialManager';
import ServiceManager from './components/ServiceManager';
import BudgetManager from './components/BudgetManager';
import ServiceTracking from './components/ServiceTracking';
import Logo from './components/Logo';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.Dashboard);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Persistence logic using LocalStorage
  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('mixto_clients');
    return saved ? JSON.parse(saved) : [];
  });

  const [materials, setMaterials] = useState<Material[]>(() => {
    const saved = localStorage.getItem('mixto_materials');
    return saved ? JSON.parse(saved) : [];
  });

  const [services, setServices] = useState<ServiceType[]>(() => {
    const saved = localStorage.getItem('mixto_services');
    return saved ? JSON.parse(saved) : [];
  });

  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const saved = localStorage.getItem('mixto_budgets');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('mixto_clients', JSON.stringify(clients));
    localStorage.setItem('mixto_materials', JSON.stringify(materials));
    localStorage.setItem('mixto_services', JSON.stringify(services));
    localStorage.setItem('mixto_budgets', JSON.stringify(budgets));
  }, [clients, materials, services, budgets]);

  const navItems = [
    { id: View.Dashboard, label: 'Dashboard', icon: LayoutDashboard },
    { id: View.Clients, label: 'Clientes', icon: Users },
    { id: View.Materials, label: 'Materiais', icon: Package },
    { id: View.Services, label: 'Serviços', icon: Wrench },
    { id: View.Budgets, label: 'Orçamentos', icon: FileText },
    { id: View.Tracking, label: 'Acompanhamento', icon: ClipboardCheck },
  ];

  const renderContent = () => {
    switch (activeView) {
      case View.Dashboard:
        return <Dashboard budgets={budgets} clients={clients} services={services} />;
      case View.Clients:
        return <ClientManager clients={clients} setClients={setClients} />;
      case View.Materials:
        return <MaterialManager materials={materials} setMaterials={setMaterials} />;
      case View.Services:
        return <ServiceManager services={services} setServices={setServices} />;
      case View.Budgets:
        return (
          <BudgetManager 
            budgets={budgets} 
            setBudgets={setBudgets}
            clients={clients}
            materials={materials}
            services={services}
          />
        );
      case View.Tracking:
        return (
          <ServiceTracking 
            budgets={budgets} 
            setBudgets={setBudgets}
            clients={clients}
            services={services}
          />
        );
      default:
        return <Dashboard budgets={budgets} clients={clients} services={services} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50 overflow-hidden">
      {/* Sidebar Desktop */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <Logo size={36} />
          <button className="lg:hidden text-slate-400" onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav className="mt-6 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
                ${activeView === item.id ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'}
              `}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
          <button onClick={() => setIsSidebarOpen(true)}>
            <Menu size={24} className="text-white" />
          </button>
          <div className="flex-1 flex justify-center">
            <Logo size={32} />
          </div>
          <div className="w-6" /> {/* Spacer */}
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Overlay mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
