import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Church, Mail, Lock, Eye, EyeOff, CreditCard, ArrowLeft, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';
import { loginUser } from '../../services/authService';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginMethod, setLoginMethod] = useState('email');
  
  const [formData, setFormData] = useState({
    email: '',
    cardNumber: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log('test')
    try {
      const identifier = loginMethod === 'email' ? formData.email : formData.cardNumber;
      
      const response = await loginUser(identifier, formData.password, loginMethod);
      
      if (response.success) {
        localStorage.setItem('church_user', JSON.stringify(response.user));
        localStorage.setItem('church_token', response.token);
        
        toast.success(`Karibu, ${response.user.firstName}!`);
        navigate(`/dashboard/${response.user.role}`);
      }
      
    } catch (error) {
      toast.error(error.message || 'Hitilafu ya kuingia. Tafadhali jaribu tena.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-8 relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>

      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 flex items-center gap-2 text-white/70 hover:text-white transition-colors z-50"
      >
        <ArrowLeft className="h-5 w-5" />
        <span className="text-sm">Nyuma</span>
      </button>

      {/* Main Container */}
      <div className="w-full max-w-md relative z-10">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600/40 to-purple-600/40 backdrop-blur-md rounded-t-3xl border border-white/10 p-8 text-white text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-400 to-purple-600 rounded-xl">
              <Church className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent mb-2">KKKT KIPUNGUNI "B"</h1>
          <p className="text-sm text-blue-200">Dayosisi ya Mashariki na Pwani</p>
        </div>

        {/* Login Form Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-b-3xl border border-white/10 p-8 text-white shadow-2xl">
          <div className="flex items-center gap-2 mb-8">
            <Sparkles className="h-5 w-5 text-blue-400" />
            <h3 className="text-xl font-bold">Ungu wa Kuingia</h3>
          </div>

          {/* Login Method Toggle */}
          <div className="mb-8 flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl">
            <button
              type="button"
              onClick={() => setLoginMethod('email')}
              className={`flex-1 py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2 text-sm font-semibold ${
                loginMethod === 'email'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">Barua Pepe</span>
            </button>
            <button
              type="button"
              onClick={() => setLoginMethod('card')}
              className={`flex-1 py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2 text-sm font-semibold ${
                loginMethod === 'card'
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <CreditCard className="h-4 w-4" />
              <span className="hidden sm:inline">Kadi</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {loginMethod === 'email' ? (
              <div>
                <label className="block text-sm font-semibold text-gray-200 mb-2">Barua Pepe</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Weka barua pepe yako"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
                    required
                  />
                  <Mail className="absolute right-3 top-3.5 h-5 w-5 text-gray-400" />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-semibold text-gray-200 mb-2">Namba ya Kadi</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Weka namba ya kadi (tarakimu tu)"
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({...formData, cardNumber: e.target.value.replace(/\D/g, '')})}
                    maxLength="12"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all"
                    required
                  />
                  <CreditCard className="absolute right-3 top-3.5 h-5 w-5 text-gray-400" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-200 mb-2">Nenosiri</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Weka nenosiri lako"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="h-4 w-4 rounded border border-white/20 bg-white/5 cursor-pointer"
                />
                <label htmlFor="remember" className="ml-2 text-sm text-gray-300 cursor-pointer">
                  Nikumbuke
                </label>
              </div>
              <Link to="/forgot-password" className="text-sm text-blue-400 hover:text-blue-300 font-semibold transition-colors">
                Umesahau nenosiri?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              {loading ? 'Inaingiza...' : 'Ingia'}
            </button>
          </form>

          {/* Registration Link */}
          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-gray-300">
              Huna akaunti?{' '}
              <Link to="/register-enhanced" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
                Jisajili hapa
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-gray-500 relative z-10">
        <p>© {new Date().getFullYear()} KKKT KIPUNGUNI "B". Haki zote zimehifadhiwa.</p>
        <p className="text-sm mt-1">Mfumo wa Usimamizi wa Kanisa v1.0</p>
      </div>
    </div>
  );
};

export default Login;