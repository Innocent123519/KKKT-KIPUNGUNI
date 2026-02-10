import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('church_user');
    if (!storedUser) {
      navigate('/login');
    } else {
      const userData = JSON.parse(storedUser);
      // Add default jumuiya if not exists
      if (!userData.jumuiya) {
        userData.jumuiya = userData.role === 'msharika' ? 'Vijana' : 
                          userData.role === 'mzee' ? 'Wazee' : 
                          userData.role === 'mchungaji' ? 'Kanisa Kikuu' : 'Admin';
      }
      setUser(userData);
    }
  }, [navigate]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Inapakia taarifa za mtumiaji...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <Sidebar user={user} onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        <Header 
          user={user} 
          onMenuClick={() => setSidebarOpen(true)}
        />
        
        <main className="py-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 lg:ml-64">
          <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} KKKT KIPUNGUNI "B". Haki zote zimehifadhiwa.
              </p>
              <div className="mt-2 md:mt-0">
                <span className="text-sm text-gray-500">
                  Mfumo wa Usimamizi wa Kanisa • v1.0.0 • {user?.role ? getRoleName(user.role) : 'Mtumiaji'}
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

// Helper function for role name
const getRoleName = (role) => {
  switch(role) {
    case 'msharika': return 'Msharika';
    case 'mzee': return 'Mzee wa Kanisa';
    case 'mchungaji': return 'Mchungaji';
    case 'mhasibu': return 'Mhasibu';
    case 'admin': return 'Administrator';
    default: return 'Mtumiaji';
  }
};

export default DashboardLayout;