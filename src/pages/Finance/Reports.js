import React, { useState } from 'react';
import { FileText, Download, Calendar, Filter, BarChart3, PieChart, TrendingUp } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';

const Reports = () => {
  const [reportType, setReportType] = useState('monthly');
  const [dateRange, setDateRange] = useState({
    start: '2024-01-01',
    end: '2024-01-31'
  });

  const reports = [
    {
      id: 1,
      name: 'Ripoti ya Mwezi',
      type: 'monthly',
      date: 'Januari 2024',
      size: '2.4 MB',
      downloads: 24
    },
    {
      id: 2,
      name: 'Ripoti ya Washirika',
      type: 'members',
      date: 'Desemba 2023',
      size: '1.8 MB',
      downloads: 18
    },
    {
      id: 3,
      name: 'Ripoti ya Fedha',
      type: 'finance',
      date: 'Mwaka 2023',
      size: '3.2 MB',
      downloads: 32
    },
    {
      id: 4,
      name: 'Ripoti ya Matukio',
      type: 'events',
      date: 'Januari 2024',
      size: '1.5 MB',
      downloads: 15
    }
  ];

  const stats = [
    { label: 'Ripoti Zilizotengenezwa', value: '24', color: 'text-blue-600' },
    { label: 'Watumiaji Walio Pakua', value: '156', color: 'text-green-600' },
    { label: 'Jumla ya Ukubwa', value: '48.2 MB', color: 'text-purple-600' },
    { label: 'Ripoti za Mwaka Huu', value: '12', color: 'text-yellow-600' }
  ];

  const handleGenerateReport = () => {
    alert(`Inatengeneza ripoti ya ${reportType}...`);
  };

  const handleDownload = (report) => {
    alert(`Inapakua: ${report.name}`);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Ripoti na Takwimu</h1>
          <p className="text-gray-600">Tengeneza na usimamie ripoti zote za kanisa</p>
        </div>
        <Button>
          <FileText className="h-4 w-4 mr-2" />
          Tengeneza Ripoti
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Report Generator */}
      <Card title="Tengeneza Ripoti Mpya" className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Aina ya Ripoti
            </label>
            <select 
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="monthly">Ripoti ya Mwezi</option>
              <option value="quarterly">Ripoti ya Robo</option>
              <option value="yearly">Ripoti ya Mwaka</option>
              <option value="members">Ripoti ya Washirika</option>
              <option value="finance">Ripoti ya Fedha</option>
              <option value="events">Ripoti ya Matukio</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tarehe ya Kuanzia
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tarehe ya Kumaliza
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
              />
            </div>
          </div>
        </div>
        
        <div className="mt-6">
          <Button onClick={handleGenerateReport} className="w-full">
            <BarChart3 className="h-4 w-4 mr-2" />
            Tengeneza Ripoti
          </Button>
        </div>
      </Card>

      {/* Available Reports */}
      <Card title="Ripoti Zilizopo">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Jina la Ripoti</th>
                <th className="text-left py-3 px-4">Aina</th>
                <th className="text-left py-3 px-4">Tarehe</th>
                <th className="text-left py-3 px-4">Ukubwa</th>
                <th className="text-left py-3 px-4">Pakuliwa</th>
                <th className="text-left py-3 px-4">Vitendo</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 text-blue-600 mr-3" />
                      <span className="font-medium">{report.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      report.type === 'monthly' ? 'bg-blue-100 text-blue-800' :
                      report.type === 'members' ? 'bg-green-100 text-green-800' :
                      report.type === 'finance' ? 'bg-purple-100 text-purple-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {report.type === 'monthly' ? 'Mwezi' :
                       report.type === 'members' ? 'Washirika' :
                       report.type === 'finance' ? 'Fedha' : 'Matukio'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-gray-700">{report.date}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-gray-700">{report.size}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-gray-700">{report.downloads} mara</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownload(report)}
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Pakua
                      </Button>
                      <Button size="sm">
                        <FileText className="h-3 w-3 mr-1" />
                        Angalia
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Chart Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <Card title="Mapato kwa Mwezi">
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Grafu ya mapato itaonekana hapa</p>
            </div>
          </div>
        </Card>
        
        <Card title="Aina za Michango">
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <PieChart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Grafu ya aina za michango</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Reports;