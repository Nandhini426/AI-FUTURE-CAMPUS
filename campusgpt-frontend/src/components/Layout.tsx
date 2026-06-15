import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Compass, 
  MessageSquareHeart, 
  TrendingUp, 
  Zap, 
  LogOut, 
  Menu, 
  X,
  User
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const userDataStr = localStorage.getItem('user');
  const user = userDataStr ? JSON.parse(userDataStr) : { name: 'Student', email: '' };

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'IKIGAI Assessment', path: '/ikigai', icon: Compass },
    { name: 'CampusGPT Chat', path: '/chat', icon: MessageSquareHeart },
    { name: 'Skill Analyzer', path: '/skills', icon: Zap },
    { name: 'Growth Report', path: '/growth', icon: TrendingUp },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex relative overflow-hidden">
      {/* Background glow orbs */}
      <div className="glow-orb-primary -top-40 -left-40"></div>
      <div className="glow-orb-secondary bottom-10 right-10"></div>

      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 glass-panel border-r border-slate-800/80 z-20">
        {/* Brand */}
        <div className="p-6 border-b border-slate-800/50">
          <Link to="/dashboard" className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent tracking-wide font-sans">
              CampusGPT
            </span>
          </Link>
          <span className="text-[10px] text-slate-400 tracking-wider uppercase block mt-1">
            From Confusion to Confidence
          </span>
        </div>

        {/* User Card */}
        <div className="p-4 mx-4 my-4 rounded-xl bg-slate-800/30 border border-slate-800/50 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-violet-600 flex items-center justify-center font-bold text-sm shadow-md">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-xs font-semibold text-slate-200 truncate">{user.name}</h4>
            <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
          </div>
        </div>

        {/* Menu Links */}
        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-blue-600/20 text-blue-400 border-l-4 border-blue-500 shadow-neon' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-800/50">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        {/* Top Navbar - Mobile & Desktop Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800/30 glass-panel md:bg-transparent md:backdrop-filter-none md:border-b-0">
          <button
            className="md:hidden p-2 text-slate-400 hover:text-slate-200"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="md:hidden">
            <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              CampusGPT
            </span>
          </div>

          <div className="hidden md:block">
            <h1 className="text-sm font-medium text-slate-400">
              Welcome back, <span className="text-slate-200 font-bold">{user.name}</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-xs font-semibold shadow-inner text-blue-400">
              <User className="w-4 h-4" />
            </div>
          </div>
        </header>

        {/* Main Dashboard Panel */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 md:hidden flex justify-end">
          <div className="w-80 h-full bg-[#0F172A] border-l border-slate-800 flex flex-col p-6 relative">
            <button
              className="absolute top-6 left-6 p-2 text-slate-400 hover:text-slate-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>

            <div className="mt-16 flex-1 flex flex-col">
              {/* User Details */}
              <div className="mb-8 p-4 rounded-xl bg-slate-800/30 border border-slate-800/40 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-violet-600 flex items-center justify-center font-bold text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-xs font-semibold text-slate-200 truncate">{user.name}</h4>
                  <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2 flex-1">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive 
                          ? 'bg-blue-600/20 text-blue-400 border-l-4 border-blue-500 shadow-neon' 
                          : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>

              {/* Logout */}
              <div className="pt-6 border-t border-slate-800/50">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
