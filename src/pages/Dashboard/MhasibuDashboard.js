import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3 } from 'lucide-react';
import Card from '../../components/Common/Card';

const MhasibuDashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard ya Mhasibu</h1>

      {/* Quick Reports Access */}
      <Card className="mb-8 bg-gradient-to-r from-emerald-50 to-green-50 border-green-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <BarChart3 className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">Ripoti za Matoleo</h3>
              <p className="text-sm text-gray-600">Angalia matoleo na grafu nzuri za kina</p>
            </div>
          </div>
          <Link
            to="/reports/matoleo"
            className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <BarChart3 className="h-4 w-4" />
            View Reports
          </Link>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Jumla ya Mapato</h3>
          <p className="text-3xl font-bold text-green-600">TZS 45.2M</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Madeni Yanayosubiri</h3>
          <p className="text-3xl font-bold text-red-600">TZS 4.2M</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Ahadi Zilizotimizwa</h3>
          <p className="text-3xl font-bold text-blue-600">87%</p>
        </Card>
      </div>
      
      <Card title="Marejesho ya Hivi Karibuni">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Tarehe</th>
                <th className="text-left py-2">Mshirika</th>
                <th className="text-left py-2">Aina</th>
                <th className="text-left py-2">Kiasi</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2">15/01/2024</td>
                <td className="py-2">John Doe</td>
                <td className="py-2">Jengo</td>
                <td className="py-2 font-bold">TZS 200,000</td>
              </tr>
              <tr className="border-b">
                <td className="py-2">14/01/2024</td>
                <td className="py-2">Jane Smith</td>
                <td className="py-2">Uwakili</td>
                <td className="py-2 font-bold">TZS 150,000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default MhasibuDashboard;