import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Church, Lock, CheckCircle, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [passwordReset, setPasswordReset] = useState(false);
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });

  // Get email from URL query params
  const queryParams = new URLSearchParams(location.search);
  const email = queryParams.get('email') || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Nenosiri halifanani');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Nenosiri lazima liwe na angalau herufi 6');
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Update user password in localStorage (in real app, this would be API call)
      const storedUser = localStorage.getItem('church_user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        // In real app, you would update the password in your backend
        console.log(`Password updated for user: ${user.email}`);
      }

      toast.success('Nenosiri limebadilishwa kikamilifu!');
      setPasswordReset(true);

      // Redirect to login after 3 seconds
      setTimeout(() => {
        navigate('/login');
      }, 3000);

    } catch (error) {
      toast.error('Hitilafu katika kubadilisha nenosiri. Tafadhali jaribu tena.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Church className="h-12 w-12 text-blue-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">KKKT KIPUNGUNI "B"</h1>
        </div>
        <p className="text-gray-600">Dayosisi ya Mashariki na Pwani</p>
      </div>

      {/* Reset Password Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <Link to="/login" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Rudi kwenye kuingia
        </Link>

        {!passwordReset ? (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Weka Nenosiri Jipya</h2>
            {email && (
              <p className="text-gray-600 mb-6">
                Tafadhali weka nenosiri jipya kwa akaunti: <strong>{email}</strong>
              </p>
            )}

            <form onSubmit={handleSubmit}>
              <Input
                label="Nenosiri Jipya"
                type="password"
                icon={<Lock className="h-5 w-5 text-gray-400" />}
                placeholder="Weka nenosiri jipya"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />

              <Input
                label="Thibitisha Nenosiri"
                type="password"
                icon={<Lock className="h-5 w-5 text-gray-400" />}
                placeholder="Weka nenosiri tena"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                required
              />

              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Vidokezo vya nenosiri salama:</strong>
                </p>
                <ul className="text-xs text-blue-700 mt-2 list-disc list-inside space-y-1">
                  <li>Angalau herufi 6</li>
                  <li>Angalau nambari 1</li>
                  <li>Angalau herufi kubwa 1</li>
                  <li>Angalau herufi ndogo 1</li>
                </ul>
              </div>

              <Button
                type="submit"
                loading={loading}
                className="w-full py-3 mt-6"
              >
                {loading ? 'Inabadilisha...' : 'Badilisha Nenosiri'}
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Nenosiri Limebadilishwa!</h2>
            <p className="text-gray-600 mb-6">
              Nenosiri lako limebadilishwa kikamilifu. Unaongozwa kurudi kwenye ukurasa wa kuingia...
            </p>
            <Link to="/login">
              <Button className="w-full">Endelea Kuingia</Button>
            </Link>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-gray-600">
        <p>© {new Date().getFullYear()} KKKT KIPUNGUNI "B". Haki zote zimehifadhiwa.</p>
        <p className="text-sm mt-1">Mfumo wa Usimamizi wa Kanisa v1.0</p>
      </div>
    </div>
  );
};

export default ResetPassword;