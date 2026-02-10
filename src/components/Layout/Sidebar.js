import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, // Added for registration
  Wallet, 
  Calendar, 
  Settings,
  FileText,
  BarChart3,
  Bell,
  HelpCircle,
  LogOut,
  X,
  Church,
  User,
  Shield,
  BookOpen,
  Home
} from 'lucide-react';

const Sidebar = ({ user, onClose }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('church_token');
    localStorage.removeItem('church_user');
    navigate('/login');
  };

  // Get role name in Swahili
  const getRoleName = () => {
    switch(user?.role) {
      case 'msharika': return 'Msharika';
      case 'mzee': return 'Mzee wa Kanisa';
      case 'mchungaji': return 'Mchungaji';
      case 'mhasibu': return 'Mhasibu';
      case 'admin': return 'Administrator';
      default: return 'Mtumiaji';
    }
  };

  // Get role icon
  const getRoleIcon = () => {
    switch(user?.role) {
      case 'msharika': return <User className="h-5 w-5" />;
      case 'mzee': return <Shield className="h-5 w-5" />;
      case 'mchungaji': return <Church className="h-5 w-5" />;
      case 'mhasibu': return <BookOpen className="h-5 w-5" />;
      case 'admin': return <Settings className="h-5 w-5" />;
      default: return <User className="h-5 w-5" />;
    }
  };

  // Common navigation items for all users
  const commonItems = [
    { path: `/dashboard/${user?.role}`, icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/profile', icon: User, label: 'Profaili Yangu' },
    { path: '/members/register', icon: UserPlus, label: 'Sajili Mshirika Mpya' }, // Added for all
  ];

  // Role-specific navigation items
  const roleSpecificItems = {
    msharika: [
      { path: '/pledges', icon: Wallet, label: 'Ahadi Zangu' },
      { path: '/events', icon: Calendar, label: 'Matukio' },
      { path: '/notifications', icon: Bell, label: 'Taarifa' },
    ],
    mzee: [
      { path: '/members', icon: Users, label: 'Orodha ya Washirika' },
      { path: '/events', icon: Calendar, label: 'Matukio' },
      { path: '/reports', icon: FileText, label: 'Ripoti' },
    ],
    mchungaji: [
      { path: '/members', icon: Users, label: 'Washirika' },
      { path: '/finance', icon: Wallet, label: 'Fedha' },
      { path: '/events', icon: Calendar, label: 'Matukio' },
      { path: '/reports', icon: BarChart3, label: 'Ripoti' },
    ],
    mhasibu: [
      { path: '/finance', icon: Wallet, label: 'Fedha' },
      { path: '/pledges', icon: FileText, label: 'Ahadi' },
      { path: '/reports', icon: BarChart3, label: 'Ripoti' },
    ],
    admin: [
      { path: '/members', icon: Users, label: 'Washirika' },
      { path: '/finance', icon: Wallet, label: 'Fedha' },
      { path: '/events', icon: Calendar, label: 'Matukio' },
      { path: '/reports', icon: BarChart3, label: 'Ripoti' },
      { path: '/settings', icon: Settings, label: 'Mipangilio' },
    ]
  };

  // Get navigation items for current user
  const navigationItems = [
    ...commonItems,
    ...(roleSpecificItems[user?.role] || [])
  ];

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
        <div className="flex items-center">
          <Church className="h-8 w-8 text-yellow-600" />
          <div className="ml-3">
            <h2 className="text-lg font-semibold text-gray-800">KKKT KIPUNGUNI</h2>
            <p className="text-xs text-gray-500">Mfumo wa Usimamizi</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center">
          <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-lg border-2 border-yellow-500">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-semibold text-gray-800">{user?.name || 'Mtumiaji'}</h3>
            <div className="flex items-center mt-1">
              {getRoleIcon()}
              <span className="ml-2 text-xs text-gray-500">{getRoleName()}</span>
            </div>
            <div className="mt-2 flex items-center">
              <Home className="h-3 w-3 text-gray-400 mr-1" />
              <span className="text-xs text-gray-500">Jumuiya ya {user?.jumuiya || 'Vijana'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            <item.icon className={`mr-3 h-5 w-5 ${item.path === '/members/register' ? 'text-green-600' : ''}`} />
            {item.label}
            {item.path === '/members/register' && (
              <span className="ml-auto bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                Mpya
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <a
          href="/help"
          className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900"
        >
          <HelpCircle className="mr-3 h-5 w-5" />
          Usaidizi & Maelekezo
        </a>
        
        {/* Quick Stats */}
        <div className="px-3 py-2 bg-gray-50 rounded-lg">
          <div className="flex justify-between text-xs">
            <span className="text-gray-600">Washirika:</span>
            <span className="font-semibold">1,248</span>
          </div>
          <div className="flex justify-between text-xs mt-1">
            <span className="text-gray-600">Michango:</span>
            <span className="font-semibold text-green-600">TZS 45.2M</span>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-3 py-2.5 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors mt-2"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Toka kwenye Mfumo
        </button>

        {/* Version Info */}
        <div className="px-3 pt-2 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            v1.0.0 • © {new Date().getFullYear()} KKKT
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;