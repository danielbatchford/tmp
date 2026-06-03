import { Outlet, useLocation, useNavigate } from 'react-router';
import { MessageCircle, CalendarDays, ShoppingBag } from 'lucide-react';

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/', icon: <MessageCircle size={24} />, label: 'Chat' },
    { path: '/plan', icon: <CalendarDays size={24} />, label: 'Plan' },
    { path: '/shopping', icon: <ShoppingBag size={24} />, label: 'Shopping' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F0EFEF] text-[#223788] max-w-md mx-auto relative shadow-2xl overflow-hidden font-sans" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (location.pathname.startsWith(item.path) && item.path !== '/');
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                isActive ? 'text-[#0C39DB] scale-110' : 'text-[#A0A0A0] hover:text-[#5D9BE5]'
              }`}
            >
              <div className={`p-2 rounded-full ${isActive ? 'bg-[#DBE7F2]' : 'bg-transparent'}`}>
                {item.icon}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
