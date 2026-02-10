import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LoadingSpinner from './components/Common/LoadingSpinner';

// Lazy load all components for better performance
const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Auth/Login'));
const Register = lazy(() => import('./pages/Auth/Register'));
const ForgotPassword = lazy(() => import('./pages/Auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/Auth/ResetPassword'));
const DashboardLayout = lazy(() => import('./components/Layout/DashboardLayout'));
const MsharikaDashboard = lazy(() => import('./pages/Dashboard/MsharikaDashboard'));
const MzeeDashboard = lazy(() => import('./pages/Dashboard/MzeeWaKanisaDashboard_Complete'));
const MchungajiDashboard = lazy(() => import('./pages/Dashboard/MchungajiDashboard_Complete'));
const MhasibuDashboard = lazy(() => import('./pages/Dashboard/MhasibuDashboard_Complete'));
const AdminDashboard = lazy(() => import('./pages/Dashboard/AdminDashboard_Complete'));
const MembersList = lazy(() => import('./pages/Members/MembersList'));
const MemberRegistration = lazy(() => import('./pages/Members/Registration'));
const RegistrationEnhanced = lazy(() => import('./pages/Members/RegistrationEnhanced'));
const MemberProfile = lazy(() => import('./pages/Members/MemberProfile'));
const Contributions = lazy(() => import('./pages/Finance/Contributions'));
const Pledges = lazy(() => import('./pages/Finance/Pledges'));
const Reports = lazy(() => import('./pages/Finance/Reports'));
const MatoleoReports = lazy(() => import('./pages/Finance/MatoleoReports'));
const EventsManagement = lazy(() => import('./pages/Events/EventsManagement'));
const SystemSettings = lazy(() => import('./pages/Settings/SystemSettings'));
const Unauthorized = lazy(() => import('./pages/Error/Unauthorized'));
const NotFound = lazy(() => import('./pages/Error/NotFound'));

// Check if user is authenticated
const isAuthenticated = () => {
  const token = localStorage.getItem('church_token');
  const user = localStorage.getItem('church_user');
  return !!(token && user);
};

// Get user role
const getUserRole = () => {
  try {
    const user = JSON.parse(localStorage.getItem('church_user') || '{}');
    return user.role || 'msharika';
  } catch {
    return 'msharika';
  }
};

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const auth = isAuthenticated();
  
  if (!auth) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles.length > 0) {
    const userRole = getUserRole();
    if (!allowedRoles.includes(userRole)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }
  
  return children;
};

// Public Route Component (redirect if authenticated)
const PublicRoute = ({ children }) => {
  const auth = isAuthenticated();
  
  if (auth) {
    const role = getUserRole();
    return <Navigate to={`/dashboard/${role}`} replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Suspense 
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
            <LoadingSpinner />
          </div>
        }
      >
        <Routes>
          {/* ===== PUBLIC ROUTES ===== */}
          {/* Landing Page */}
          <Route path="/" element={
            isAuthenticated() ? (
              <Navigate to={`/dashboard/${getUserRole()}`} replace />
            ) : (
              <Landing />
            )
          } />
          
          {/* Auth Routes */}
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          
          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />
          
          <Route path="/forgot-password" element={
            <PublicRoute>
              <ForgotPassword />
            </PublicRoute>
          } />
          
          <Route path="/reset-password" element={
            <PublicRoute>
              <ResetPassword />
            </PublicRoute>
          } />
          
          {/* Error Pages */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/404" element={<NotFound />} />
          
          {/* ===== PUBLIC REGISTRATION FOR NEW MSHARIKA ===== */}
          <Route path="/register-enhanced" element={
            <PublicRoute>
              <RegistrationEnhanced />
            </PublicRoute>
          } />
          
          {/* Main Dashboard Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            {/* Default dashboard based on role */}
            <Route index element={
              <ProtectedRoute>
                <Navigate to={`/dashboard/${getUserRole()}`} replace />
              </ProtectedRoute>
            } />
            
            {/* Role-specific dashboards */}
            <Route path="msharika" element={
              <ProtectedRoute allowedRoles={['msharika']}>
                <MsharikaDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="mzee" element={
              <ProtectedRoute allowedRoles={['mzee']}>
                <MzeeDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="katibu" element={
              <ProtectedRoute allowedRoles={['katibu']}>
                <MchungajiDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="mchungaji" element={
              <ProtectedRoute allowedRoles={['mchungaji']}>
                <MchungajiDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="mhasibu" element={
              <ProtectedRoute allowedRoles={['mhasibu']}>
                <MhasibuDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
          </Route>
          
          {/* ===== MEMBERS MANAGEMENT ===== */}
          <Route path="/members" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={
              <ProtectedRoute allowedRoles={['mzee', 'mchungaji', 'mhasibu', 'admin']}>
                <MembersList />
              </ProtectedRoute>
            } />
            
            <Route path="register" element={
              <ProtectedRoute>
                {/* All authenticated users can register new members */}
                <MemberRegistration />
              </ProtectedRoute>
            } />
            
            <Route path=":id" element={
              <ProtectedRoute>
                <MemberProfile />
              </ProtectedRoute>
            } />
            
            <Route path="profile" element={
              <ProtectedRoute>
                <MemberProfile />
              </ProtectedRoute>
            } />
          </Route>
          
          {/* ===== FINANCE MANAGEMENT ===== */}
          <Route path="/finance" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={
              <ProtectedRoute allowedRoles={['mchungaji', 'mhasibu', 'admin']}>
                <Contributions />
              </ProtectedRoute>
            } />
            
            <Route path="pledges" element={
              <ProtectedRoute allowedRoles={['msharika', 'mzee', 'mchungaji', 'mhasibu', 'admin']}>
                <Pledges />
              </ProtectedRoute>
            } />
            
            <Route path="reports" element={
              <ProtectedRoute allowedRoles={['mchungaji', 'mhasibu', 'admin']}>
                <Reports />
              </ProtectedRoute>
            } />
          </Route>
          
          {/* ===== EVENTS MANAGEMENT ===== */}
          <Route path="/events" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={
              <ProtectedRoute allowedRoles={['msharika', 'mzee', 'mchungaji', 'admin']}>
                <EventsManagement />
              </ProtectedRoute>
            } />
            
            <Route path="create" element={
              <ProtectedRoute allowedRoles={['mzee', 'mchungaji', 'admin']}>
                <EventsManagement />
              </ProtectedRoute>
            } />
          </Route>
          
          {/* ===== SETTINGS ===== */}
          <Route path="/settings" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={
              <ProtectedRoute allowedRoles={['admin']}>
                <SystemSettings />
              </ProtectedRoute>
            } />
          </Route>
          
          {/* ===== PROFILE ===== */}
          <Route path="/profile" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<MemberProfile />} />
          </Route>
          
          {/* ===== NOTIFICATIONS ===== */}
          <Route path="/notifications" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={
              <div className="p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Taarifa</h1>
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <p className="text-gray-600">Hakuna taarifa mpya.</p>
                </div>
              </div>
            } />
          </Route>
          
          {/* ===== REPORTS ===== */}
          <Route path="/reports" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={
              <ProtectedRoute allowedRoles={['mzee', 'mchungaji', 'mhasibu', 'admin']}>
                <Reports />
              </ProtectedRoute>
            } />
          </Route>

          {/* ===== MATOLEO REPORTS ===== */}
          <Route path="/reports/matoleo" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={
              <ProtectedRoute allowedRoles={['mchungaji', 'mhasibu', 'admin']}>
                <MatoleoReports />
              </ProtectedRoute>
            } />
          </Route>
          
          {/* ===== PLEDGES ===== */}
          <Route path="/pledges" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={
              <ProtectedRoute allowedRoles={['msharika', 'mzee', 'mchungaji', 'mhasibu', 'admin']}>
                <Pledges />
              </ProtectedRoute>
            } />
          </Route>
          
          {/* ===== CATCH-ALL 404 ROUTE ===== */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
            style: {
              background: '#10B981',
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
            style: {
              background: '#EF4444',
            },
          },
          loading: {
            duration: Infinity,
            style: {
              background: '#3B82F6',
            },
          },
        }}
      />
    </Router>
  );
}

export default App;