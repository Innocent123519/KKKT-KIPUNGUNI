import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Church, Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Simulate sending reset email
      console.log(`Password reset email sent to: ${email}`);
      
      toast.success('Barua pepe ya kubadilisha nenosiri imetumwa!');
      setEmailSent(true);

    } catch (error) {
      toast.error('Hitilafu katika kutuma barua pepe. Tafadhali jaribu tena.');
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

      {/* Forgot Password Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <Link to="/login" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Rudi kwenye kuingia
        </Link>

        {!emailSent ? (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Sahau Nenosiri</h2>
            <p className="text-gray-600 mb-6">
              Weka barua pepe yako. Tutakutumia kiungo cha kubadilisha nenosiri.
            </p>

            <form onSubmit={handleSubmit}>
              <Input
                label="Barua Pepe"
                type="email"
                icon={<Mail className="h-5 w-5 text-gray-400" />}
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button
                type="submit"
                loading={loading}
                className="w-full py-3 mt-4"
              >
                {loading ? 'Inatumia...' : 'Tuma Kiungo cha Kubadilisha'}
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Barua Pepe Imetumwa!</h2>
            <p className="text-gray-600 mb-6">
              Tumehakikishia barua pepe kwa <strong>{email}</strong> yenye kiungo cha kubadilisha nenosiri.
              Tafadhali angalia inbox yako na fuata maelekezo.
            </p>
            <div className="space-y-3">
              <Link to="/login">
                <Button className="w-full">Rudi Kwenye Kuingia</Button>
              </Link>
              <button
                onClick={() => setEmailSent(false)}
                className="text-blue-600 hover:text-blue-700 text-sm"
              >
                Tuma tena barua pepe
              </button>
            </div>
          </div>
        )}

        {/* Help Information */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 text-center">
            Ukishindwa kupata barua pepe, angalia folder ya spam au 
            wasiliana na msimamizi wa mfumo: <strong>support@kkktkipunguni.tz</strong>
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

export default ForgotPassword;