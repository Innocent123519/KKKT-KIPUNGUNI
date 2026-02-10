import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Home, ArrowLeft } from 'lucide-react';
import Button from '../../components/Common/Button';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mx-auto w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6">
          <Search className="h-10 w-10 text-blue-600" />
        </div>
        
        <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Ukurasa Haupo</h2>
        
        <p className="text-gray-600 mb-8">
          Ukurasa ulioombwa haupo. Huenda umeandika anuani isiyo sahihi au ukurasa umefutwa.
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
        
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800">
            <strong>Usaidizi:</strong> Unaweza kujaribu:
          </p>
          <ul className="text-xs text-blue-700 mt-2 list-disc list-inside space-y-1">
            <li>Kuangalia kama umeandika anuani kwa usahihi</li>
            <li>Kutumia menu ya upande kufikia ukurasa unautaka</li>
            <li>Kuwasiliana na msimamizi wa mfumo kwa usaidizi</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NotFound;