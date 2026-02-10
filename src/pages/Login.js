import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Church } from 'lucide-react';
import toast from 'react-hot-toast';
import Input from '../components/Common/Input';
import Button from '../components/Common/Button';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'msharika'
  });

  const roles = [
    { id: 'msharika', name: 'Msharika' },
    { id: 'mzee', name: 'Mzee wa Kanisa' },
    { id: 'mchungaji', name: 'Mchungaji' },
    { id: 'mhasibu', name: 'Mhasibu' },
    { id: 'admin', name: 'Admin' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock user data
      const userData = {
        id: Date.now(),
        name: formData.username === 'demo' ? 'Demo User' : formData.username,
        role: formData.role,
        email: `${formData.username}@example.com`
      };

      // Save to localStorage
      localStorage.setItem('church_user', JSON.stringify(userData));
      localStorage.setItem('church_token', 'mock_token_' + Date.now());

      toast.success('Umefanikiwa kuingia!');
      navigate(`/dashboard/${formData.role}`);

    } catch (error) {
      toast.error('Hitilafu ya kuingia. Tafadhali jaribu tena.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role) => {
    setFormData({
      username: 'demo',
      password: 'demo123',
      role: role
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-church-blue to-church-purple flex flex-col items-center justify-center px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8 text-white">
        <div className="flex items-center justify-center mb-4">
          <Church className="h-16 w-16 text-church-gold mr-3" />
          <div className="text-left">
            <h1 className="text-4xl font-bold">KKKT KIPUNGUNI "B"</h1>
            <p className="text-white/90 text-lg">Dayosisi ya Mashariki na Pwani</p>
          </div>
        </div>
        <p className="text-xl">Mfumo wa Usimamizi wa Kanisa</p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-4xl bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Side - Role Selection */}
          <div className="bg-gradient-to-br from-church-blue to-church-purple p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">Chagua Jukumu Lako</h2>
            <p className="mb-8 text-white/90">
              Chagua jukumu lako la kuingia kwenye mfumo
            </p>
            
            <div className="grid grid-cols-2 gap-3">
              {roles.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, role: role.id })}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.role === role.id
                      ? 'border-white bg-white/20'
                      : 'border-white/30 hover:border-white/50'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span className="font-semibold">{role.name}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Demo Login */}
            <div className="mt-8">
              <p className="text-sm text-white/80 mb-3">Ingia kwa ajili ya kujaribu:</p>
              <div className="flex flex-wrap gap-2">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => handleDemoLogin(role.id)}
                    className="px-3 py-1 bg-white/20 rounded-lg text-sm hover:bg-white/30"
                  >
                    {role.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Ingia kwenye Mfumo</h2>
            <p className="text-gray-600 mb-6">
              Weka taarifa zako za kuingia
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Selected Role Display */}
              {formData.role && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center">
                    <span className="font-medium text-green-800">
                      Umemchagua: {roles.find(r => r.id === formData.role)?.name}
                    </span>
                  </div>
                </div>
              )}

              <Input
                label="Jina la Mtumiaji"
                placeholder="Weka jina la mtumiaji"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                required
              />

              <Input
                label="Nenosiri"
                type="password"
                placeholder="Weka nenosiri lako"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />

              <Button
                type="submit"
                loading={loading}
                className="w-full py-3"
                disabled={!formData.role}
              >
                {loading ? 'Inaingiza...' : 'Ingia kwenye Mfumo'}
              </Button>
            </form>

            {/* Stats */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-4 text-center text-sm">
                <div>
                  <p className="text-gray-600">Washirika</p>
                  <p className="text-2xl font-bold text-church-blue">1,248</p>
                </div>
                <div>
                  <p className="text-gray-600">Michango</p>
                  <p className="text-2xl font-bold text-green-600">TZS 45.2M</p>
                </div>
                <div>
                  <p className="text-gray-600">Shughuli</p>
                  <p className="text-2xl font-bold text-purple-600">12</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-white text-center">
        <p className="text-sm">© {new Date().getFullYear()} KKKT KIPUNGUNI "B"</p>
        <p className="text-sm opacity-80">Mfumo wa Usimamizi wa Kanisa v1.0</p>
      </div>
    </div>
  );
};

export default Login;