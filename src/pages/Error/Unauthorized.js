import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Home, ArrowLeft } from 'lucide-react';
import Button from '../../components/Common/Button';

const Unauthorized = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
          <Shield className="h-10 w-10 text-red-600" />
        </div>
        
        <h1 className="text-4xl font-bold text-gray-800 mb-4">401</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Huna Ruhusa</h2>
        
        <p className="text-gray-600 mb-8">
          Huna ruhusa ya kuingia kwenye ukurasa huu. Tafadhali wasiliana na msimamizi wa mfumo kama unahitaji ruhusa hii.
        </p>
        
        <div className="space-y-4">
          <Link to="/">
            <Button className="w-full">
              <Home className="h-4 w-4 mr-2" />
              Rudi Kwenye Dashboard
            </Button>
          </Link>
          
          <Link to="/login">
            <Button variant="outline" className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Rudi Kwenye Login
            </Button>
          </Link>
        </div>
        
        <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-sm text-yellow-800">
            <strong>Maelekezo:</strong> Ukihitaji ruhusa ya kufikia ukurasa huu, tafadhali wasiliana na mzee wa kanisa au msimamizi wa mfumo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;