import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Church, User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';
import { registerMsharika } from '../../services/authService';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate form
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
        toast.error('Tafadhali jaza sehemu zote zinazohitajika');
        setLoading(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        toast.error('Nenosiri halifanani');
        setLoading(false);
        return;
      }

      if (formData.password.length < 6) {
        toast.error('Nenosiri lazima liwe na angalau herufi 6');
        setLoading(false);
        return;
      }

      // Call the register function
      const response = await registerMsharika(
        formData.email,
        formData.password,
        `${formData.firstName} ${formData.lastName}`,
        '',
        '',
        '',
        '',
        ''
      );

      if (response.success) {
        toast.success('Usajili umekamilika! Sasa unaweza kuingia.');
        navigate('/login');
      }

    } catch (error) {
      toast.error(error.message || 'Hitilafu katika usajili. Tafadhali jaribu tena.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-8">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8 w-full">
        <div className="flex items-center justify-center mb-4">
          <Church className="h-8 sm:h-12 w-8 sm:w-12 text-blue-600 mr-2 sm:mr-3" />
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">KKKT KIPUNGUNI "B"</h1>
        </div>
        <p className="text-sm sm:text-base text-gray-600">Dayosisi ya Mashariki na Pwani</p>
      </div>

      {/* Registration Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Jisajili Kama Msharika</h2>
        <p className="text-sm sm:text-base text-gray-600 mb-6">Kujenga akaunti mpya kwa haraka</p>

        <form onSubmit={handleSubmit}>
          <Input
            label="Jina la Kwanza"
            icon={<User className="h-5 w-5 text-gray-400" />}
            placeholder="Weka jina la kwanza"
            value={formData.firstName}
            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
            required
          />

          <Input
            label="Jina la Mwisho"
            placeholder="Weka jina la mwisho"
            value={formData.lastName}
            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
            required
          />

          <Input
            label="Barua Pepe"
            type="email"
            icon={<Mail className="h-5 w-5 text-gray-400" />}
            placeholder="example@email.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />

          <div className="relative">
            <Input
              label="Nenosiri"
              type={showPassword ? "text" : "password"}
              icon={<Lock className="h-5 w-5 text-gray-400" />}
              placeholder="Weka nenosiri lako"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-10 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>

          <div className="relative">
            <Input
              label="Thibitisha Nenosiri"
              type={showConfirmPassword ? "text" : "password"}
              icon={<Lock className="h-5 w-5 text-gray-400" />}
              placeholder="Weka nenosiri tena"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-10 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>

          <Button
            type="submit"
            loading={loading}
            className="w-full py-3"
          >
            {loading ? 'Inasajili...' : 'Jisajili'}
          </Button>
        </form>

        {/* Login Link */}
        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-600">
            Tayari una akaunti?{' '}
            <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
              Ingia hapa
            </Link>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-gray-600">
        <p>© {new Date().getFullYear()} KKKT KIPUNGUNI "B". Haki zote zimehifadhiwa.</p>
        <p className="text-sm mt-1">Mfumo wa Usimamizi wa Kanisa v1.0</p>
      </div>
    </div>
  );
};

export default Register;