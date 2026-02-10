import React, { useState } from 'react';
import { Menu, Bell, Search, ChevronDown, Calendar, Home, UserPlus, Copy, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = ({ user, onMenuClick }) => {
  const [notifications] = useState([
    { id: 1, text: 'Ahadi yako ya jengo inakaribia tarehe ya mwisho', time: '2 dakika zilizopita', read: false },
    { id: 2, text: 'Mkutano wa wazee utafanyika kesho', time: '1 saa iliyopita', read: false },
  ]);

  const [showNotifications, setShowNotifications] = useState(false);
  const [showCredentials, setShowCredentials] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  // Show credentials only for admin, mchungaji, mzee
  const shouldShowCredentials = ['admin', 'mchungaji', 'mzee'].includes(user?.role);
  
  // Dynamic credentials based on user role
  const getCredentials = () => {
    const credentialsMap = {
      admin: { email: 'admin123@gmail.com', password: 'jaysen4831' },
      mchungaji: { email: 'mchungaji123@gmail.com', password: 'jaysen4831' },
      mzee: { email: 'mzee123@gmail.com', password: 'jaysen4831' }
    };
    return credentialsMap[user?.role] || { email: '', password: '' };
  };
  const credentials = getCredentials();

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Get current date in Swahili
  const getCurrentDate = () => {
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('sw-TZ', options);
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Menu & Title */}
          <div className="flex items-center">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100"
            >
              <Menu className="h-6 w-6" />
            </button>

            <div className="ml-4 lg:ml-0">
              <div className="flex items-center">
                <Home className="h-5 w-5 text-gray-400 mr-2" />
                <h1 className="text-xl font-semibold text-gray-800">
                  {user?.role === 'msharika' ? 'Dashboard ya Msharika' :
                   user?.role === 'mzee' ? 'Dashboard ya Mzee' :
                   user?.role === 'mchungaji' ? 'Dashboard ya Mchungaji' :
                   user?.role === 'mhasibu' ? 'Dashboard ya Mhasibu' :
                   'Dashboard ya Admin'}
                </h1>
              </div>
              <p className="text-sm text-gray-500 hidden md:block">
                {getCurrentDate()}
              </p>
            </div>
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center space-x-4">
            {/* Quick Registration Button */}
            <Link
              to="/members/register"
              className="hidden md:flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Sajili Mshirika
            </Link>

            {/* Search */}
            <div className="hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="search"
                  placeholder="Tafuta mshirika, tukio, ripoti..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-64"
                />
              </div>
            </div>

            {/* Date Display - Mobile */}
            <div className="lg:hidden flex items-center px-3 py-2 bg-gray-50 rounded-lg">
              <Calendar className="h-4 w-4 text-gray-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">
                {new Date().toLocaleDateString('sw-TZ', { day: 'numeric', month: 'short' })}
              </span>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-full hover:bg-gray-100 relative"
              >
                <Bell className="h-5 w-5 text-gray-500" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                )}
              </button>

              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowNotifications(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
                    <div className="p-4 border-b border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-800">Taarifa Mpya</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map(notification => (
                          <div
                            key={notification.id}
                            className={`p-4 border-b border-gray-100 hover:bg-gray-50 ${
                              !notification.read ? 'bg-blue-50' : ''
                            }`}
                          >
                            <p className="text-sm text-gray-800">{notification.text}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center">
                          <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                          <p className="text-gray-500">Hakuna taarifa mpya</p>
                        </div>
                      )}
                    </div>
                    <div className="p-4 border-t border-gray-200">
                      <Link
                        to="/notifications"
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Angalia taarifa zote
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Credentials Info - For Admin, Mchungaji, Mzee */}
            {shouldShowCredentials && (
              <div className="relative z-30">
                <button
                  onClick={() => setShowCredentials(!showCredentials)}
                  className="px-3 sm:px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs sm:text-sm font-semibold rounded-lg hover:shadow-lg transition-shadow whitespace-nowrap"
                >
                  🔐 Taarifa
                </button>

                {showCredentials && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowCredentials(false)}
                    />
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-lg shadow-xl border-2 border-blue-200 z-20 max-h-96 overflow-y-auto">
                      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 sm:p-4 border-b border-blue-200 sticky top-0">
                        <h3 className="text-base sm:text-lg font-semibold text-white">🔐 Taarifa Zako za Kuingia</h3>
                        <p className="text-blue-100 text-xs mt-1">Taarifa hii ni siri - weka salama!</p>
                      </div>
                      <div className="p-3 sm:p-4 space-y-4">
                        {/* Email */}
                        <div>
                          <label className="text-xs font-semibold text-gray-600">📧 Barua Pepe</label>
                          <div className="mt-1 flex items-center gap-2 bg-gray-50 p-2 sm:p-3 rounded-lg border border-gray-300">
                            <input
                              type="text"
                              value={credentials.email}
                              readOnly
                              className="flex-1 bg-transparent text-xs sm:text-sm font-mono text-gray-800 outline-none"
                            />
                            <button
                              onClick={() => copyToClipboard(credentials.email, 'email')}
                              className="p-1.5 sm:p-2 hover:bg-gray-200 rounded transition-colors"
                              title="Nakili"
                            >
                              {copiedField === 'email' ? (
                                <Check className="h-4 w-4 text-green-600" />
                              ) : (
                                <Copy className="h-4 w-4 text-gray-500" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Password */}
                        <div>
                          <label className="text-xs font-semibold text-gray-600">🔑 Nenosiri</label>
                          <div className="mt-1 flex items-center gap-2 bg-gray-50 p-2 sm:p-3 rounded-lg border border-gray-300">
                            <input
                              type="password"
                              value={credentials.password}
                              readOnly
                              className="flex-1 bg-transparent text-xs sm:text-sm font-mono text-gray-800 outline-none"
                            />
                            <button
                              onClick={() => copyToClipboard(credentials.password, 'password')}
                              className="p-1.5 sm:p-2 hover:bg-gray-200 rounded transition-colors"
                              title="Nakili"
                            >
                              {copiedField === 'password' ? (
                                <Check className="h-4 w-4 text-green-600" />
                              ) : (
                                <Copy className="h-4 w-4 text-gray-500" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Info */}
                        <div className="bg-blue-50 p-2 sm:p-3 rounded-lg border border-blue-200">
                          <p className="text-xs text-blue-800">
                            <strong>⚠️ Muhimu:</strong> Jaza siri hizi ambapo kina barua pepe iliyoonyeshwa. Taarifa hii itabadilishwa baadae.
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* User Profile */}
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold border-2 border-yellow-500">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="hidden md:block ml-2">
                <p className="text-sm font-medium text-gray-800">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <ChevronDown className="ml-1 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;