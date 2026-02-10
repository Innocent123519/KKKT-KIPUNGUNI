import React, { useState, useRef, useMemo } from 'react';
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Download, Calendar, TrendingUp, Eye, RefreshCw, TrendingDown } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';

const MatoleoReports = () => {
  const [reportType, setReportType] = useState('monthly');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const reportRef = useRef();

  // Sample data for matoleo (contributions) - Complete dataset
  const generateCompleteMatoleoData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    return {
      monthly: months.map((month, index) => ({
        month,
        total: Math.floor(Math.random() * 5000000) + 2000000,
        count: Math.floor(Math.random() * 150) + 80,
        members: Math.floor(Math.random() * 3000000) + 1000000,
        building: Math.floor(Math.random() * 1500000) + 500000,
        previous: index > 0 ? Math.floor(Math.random() * 4500000) + 2000000 : 0
      })),
      members: [
        { name: 'Juma Hassan', contributions: 450000, count: 12, growth: 15 },
        { name: 'Maria Kimani', contributions: 380000, count: 10, growth: 12 },
        { name: 'Peter Kipchoge', contributions: 520000, count: 15, growth: 18 },
        { name: 'Grace Mwangi', contributions: 295000, count: 8, growth: 8 },
        { name: 'Samuel Okafor', contributions: 360000, count: 9, growth: 10 },
        { name: 'Ruth Mutua', contributions: 410000, count: 11, growth: 14 },
        { name: 'David Kiplagat', contributions: 280000, count: 7, growth: 5 },
        { name: 'Rebecca Ndung\'u', contributions: 490000, count: 13, growth: 16 }
      ],
      categories: [
        { name: 'Members', value: 3600000, percentage: 60 },
        { name: 'Building Fund', value: 1500000, percentage: 25 },
        { name: 'Church Events', value: 450000, percentage: 7.5 },
        { name: 'Maintenance', value: 270000, percentage: 4.5 },
        { name: 'Other', value: 180000, percentage: 3 }
      ],
      growth: [
        { month: 'Jan', value: 2000000, baseline: 1800000 },
        { month: 'Feb', value: 2200000, baseline: 1800000 },
        { month: 'Mar', value: 2400000, baseline: 1800000 },
        { month: 'Apr', value: 2350000, baseline: 1800000 },
        { month: 'May', value: 2600000, baseline: 1800000 },
        { month: 'Jun', value: 2800000, baseline: 1800000 },
        { month: 'Jul', value: 3100000, baseline: 1800000 },
        { month: 'Aug', value: 3200000, baseline: 1800000 },
        { month: 'Sep', value: 3050000, baseline: 1800000 },
        { month: 'Oct', value: 3400000, baseline: 1800000 },
        { month: 'Nov', value: 3600000, baseline: 1800000 },
        { month: 'Dec', value: 3800000, baseline: 1800000 }
      ]
    };
  };

  const [matoleoData] = useState(generateCompleteMatoleoData());

  // Get display data based on active report
  const displayData = useMemo(() => {
    if (reportType === 'monthly' || reportType === 'weekly' || reportType === 'daily') {
      return matoleoData.monthly;
    } else if (reportType === 'category') {
      return matoleoData.categories;
    }
    return matoleoData.monthly;
  }, [reportType, matoleoData]);

  // Calculate statistics
  const totalContributions = displayData.reduce((sum, item) => sum + (item.total || item.value || 0), 0);
  const totalEntries = displayData.reduce((sum, item) => sum + (item.count || 0), 0);
  const averagePerEntry = totalEntries > 0 ? Math.floor(totalContributions / totalEntries) : 0;
  
  // Growth calculation
  const growthData = matoleoData.growth;
  const currentTotal = growthData[growthData.length - 1]?.value || 0;
  const previousTotal = growthData[0]?.value || 0;
  const growthPercentage = previousTotal > 0 ? (((currentTotal - previousTotal) / previousTotal) * 100).toFixed(1) : 0;

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const handleGeneratePDF = async () => {
    try {
      toast.loading('Inapata PDF report...');
      
      const element = reportRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= 297;
      }

      const filename = `Matoleo_Report_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(filename);
      toast.success('PDF imedownloadika kwa njia!');
    } catch (error) {
      toast.error('Hitilafu katika kugenerate PDF');
    }
  };

  const handleRefresh = () => {
    setReportType('monthly');
    setStartDate('');
    setEndDate('');
    toast.success('Report imechamatishwa');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg shadow-lg p-6 sm:p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Ripoti za Matoleo</h1>
            <p className="text-green-100">Amuoni hali ya matoleo yenye grafu na takwimu za kina</p>
          </div>
          <TrendingUp className="h-12 w-12 text-green-200" />
        </div>
      </div>

      {/* Filter Section */}
      <Card title="Chaguo za Ripoti" subtitle="Teua tarehe na aina ya ripoti">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Aina ya Ripoti</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 text-sm"
            >
              <option value="monthly">Kwa Mwezi</option>
              <option value="weekly">Kwa Wiki</option>
              <option value="daily">Kwa Siku</option>
              <option value="category">Aina ya Matoleo</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tarehe ya Kuanza</label>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-gray-400" />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tarehe ya Kumalizia</label>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-gray-400" />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
          </div>

          <div className="flex items-end gap-2">
            <Button 
              onClick={handleRefresh}
              className="flex-1 bg-gray-600 hover:bg-gray-700 flex items-center justify-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              <span className="hidden sm:inline">Chamatisha</span>
            </Button>
          </div>
        </div>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card className="bg-white hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-xs sm:text-sm font-medium">Jumla ya Matoleo</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-2">TZS {(totalContributions / 1000000).toFixed(1)}M</p>
              <p className="text-xs text-gray-400 mt-1">Katika kipindi hiki</p>
            </div>
            <div className="bg-blue-100 p-2 sm:p-3 rounded-lg">
              <TrendingUp className="h-5 sm:h-6 w-5 sm:w-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-white hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-xs sm:text-sm font-medium">Ingizo za Matoleo</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-2">{totalEntries}</p>
              <p className="text-xs text-gray-400 mt-1">Jumla ya kuingia</p>
            </div>
            <div className="bg-green-100 p-2 sm:p-3 rounded-lg">
              <Eye className="h-5 sm:h-6 w-5 sm:w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-white hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-xs sm:text-sm font-medium">Wastani kwa Ingizo</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-2">TZS {(averagePerEntry / 1000).toFixed(0)}K</p>
              <p className="text-xs text-gray-400 mt-1">Walawi kila kuingia</p>
            </div>
            <div className="bg-purple-100 p-2 sm:p-3 rounded-lg">
              <TrendingUp className="h-5 sm:h-6 w-5 sm:w-6 text-purple-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-white hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-xs sm:text-sm font-medium">Ukuaji Kwa Kawaida</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-2">{growthPercentage}%</p>
              <p className="text-xs text-gray-400 mt-1">Tangu Januari hadi Desemba</p>
            </div>
            <div className={`p-2 sm:p-3 rounded-lg ${growthPercentage >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
              {growthPercentage >= 0 ? 
                <TrendingUp className="h-5 sm:h-6 w-5 sm:w-6 text-green-600" /> :
                <TrendingDown className="h-5 sm:h-6 w-5 sm:w-6 text-red-600" />
              }
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Report */}
      <div ref={reportRef} className="space-y-6 bg-white p-4 sm:p-6 rounded-lg">
        {/* Title for PDF */}
        <div className="text-center mb-8 hidden print:block">
          <h2 className="text-3xl font-bold text-gray-800">Ripoti ya Matoleo</h2>
          <p className="text-gray-600">KKKT KIPUNGUNI "B"</p>
          <p className="text-gray-500 mt-2">Tarehe: {new Date().toLocaleDateString('sw-TZ')}</p>
          <p className="text-gray-400 text-sm">Aina ya Ripoti: {reportType === 'monthly' ? 'Kwa Mwezi' : reportType === 'weekly' ? 'Kwa Wiki' : reportType === 'daily' ? 'Kwa Siku' : 'Aina za Matoleo'}</p>
        </div>

        {/* 1. Monthly Matoleo Report */}
        {(reportType === 'monthly' || reportType === 'weekly' || reportType === 'daily') && (
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 sm:p-6 rounded-lg">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              {reportType === 'monthly' ? 'Ripoti ya Matoleo Kwa Mwezi' : reportType === 'weekly' ? 'Ripoti ya Matoleo Kwa Wiki' : 'Ripoti ya Matoleo Kwa Siku'}
            </h3>
            <p className="text-sm text-gray-600 mb-4">Grafu inaonyesha jumla ya matoleo iliyoingizwa kwa kipindi cha wakati</p>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={matoleoData.monthly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `TZS ${(value / 1000000).toFixed(1)}M`} />
                <Legend />
                <Bar dataKey="total" fill="#3B82F6" name="Jumla ya Matoleo" />
                <Bar dataKey="members" fill="#10B981" name="Matoleo ya Wanachama" />
                <Bar dataKey="building" fill="#F59E0B" name="Matoleo ya Ujenzi" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* 2. Member Contributions Report */}
        {reportType === 'category' && (
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 sm:p-6 rounded-lg">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Ripoti ya Matoleo ya Wanachama</h3>
            <p className="text-sm text-gray-600 mb-4">Jina la mwanachama, jumla ya matoleo, idadi ya kuingia, na ukuaji wa kawaida</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-4 py-2 text-left">Jina</th>
                    <th className="px-4 py-2 text-right">Matoleo (TZS)</th>
                    <th className="px-4 py-2 text-center">Kuingia</th>
                    <th className="px-4 py-2 text-center">Ukuaji %</th>
                  </tr>
                </thead>
                <tbody>
                  {matoleoData.members.map((member, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                      <td className="px-4 py-3">{member.name}</td>
                      <td className="px-4 py-3 text-right font-semibold">{(member.contributions / 1000).toFixed(0)}K</td>
                      <td className="px-4 py-3 text-center">{member.count}</td>
                      <td className="px-4 py-3 text-center text-green-600 font-semibold">+{member.growth}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. Growth Report */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 sm:p-6 rounded-lg">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Ripoti ya Ukuaji wa Matoleo</h3>
          <p className="text-sm text-gray-600 mb-4">Mwelekeo wa ukuaji wa matoleo kwa mwezi kutoka Januari hadi Desemba</p>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `TZS ${(value / 1000000).toFixed(1)}M`} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#10B981" 
                name="Matoleo Halisi"
                strokeWidth={3}
                dot={{ fill: '#10B981', r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="baseline" 
                stroke="#D1D5DB" 
                name="Kiwango cha Kufanya"
                strokeDasharray="5 5"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 4. Mix/Category Distribution Report */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 sm:p-6 rounded-lg">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Ripoti ya Mchanganyiko wa Aina za Matoleo</h3>
          <p className="text-sm text-gray-600 mb-4">Mgawanyo wa matoleo kwa aina tofauti ya jengo, wanachama, na matukio</p>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={matoleoData.categories}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={({ name, percentage }) => `${name}: ${percentage}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {matoleoData.categories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `TZS ${(value / 1000000).toFixed(1)}M`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matoleoData.categories.map((cat, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full" style={{backgroundColor: COLORS[idx]}}></div>
                  <span className="text-sm font-medium">{cat.name}</span>
                </div>
                <span className="text-sm font-bold text-gray-700">{cat.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Section */}
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg border-2 border-gray-200">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Muhtasari wa Ripoti</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-3 sm:p-4 rounded-lg border-l-4 border-blue-500">
              <p className="text-xs sm:text-sm text-gray-600">Jumla ya Matoleo Kote</p>
              <p className="text-xl sm:text-2xl font-bold text-blue-600 mt-1">TZS {(totalContributions / 1000000).toFixed(2)}M</p>
              <p className="text-xs text-gray-500 mt-1">Matoleo yote yaliyoingizwa</p>
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-lg border-l-4 border-green-500">
              <p className="text-xs sm:text-sm text-gray-600">Ingizo za Matoleo</p>
              <p className="text-xl sm:text-2xl font-bold text-green-600 mt-1">{totalEntries}</p>
              <p className="text-xs text-gray-500 mt-1">Idadi ya kuingia matoleo</p>
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-lg border-l-4 border-purple-500">
              <p className="text-xs sm:text-sm text-gray-600">Wastani kwa Ingizo</p>
              <p className="text-xl sm:text-2xl font-bold text-purple-600 mt-1">TZS {(averagePerEntry / 1000).toFixed(0)}K</p>
              <p className="text-xs text-gray-500 mt-1">Kila ingizo kwa kawaida</p>
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-lg border-l-4 border-orange-500">
              <p className="text-xs sm:text-sm text-gray-600">Ukuaji wa Jumla</p>
              <p className="text-xl sm:text-2xl font-bold text-orange-600 mt-1">+{growthPercentage}%</p>
              <p className="text-xs text-gray-500 mt-1">Tangu mwanzo wa mwaka</p>
            </div>
          </div>
        </div>

        {/* Detailed Analysis */}
        {reportType === 'category' && (
          <div className="bg-blue-50 p-4 sm:p-6 rounded-lg border-2 border-blue-200">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Uchanganuzi wa Kina - Wanachama wa Juu Walichochangia</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {matoleoData.members.slice(0, 4).map((member, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-700">{member.name}</h4>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">#{idx + 1}</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-600">Matoleo: <span className="font-bold text-blue-600">TZS {(member.contributions / 1000).toFixed(0)}K</span></p>
                    <p className="text-sm text-gray-600">Kuingia: <span className="font-bold text-green-600">{member.count}x</span></p>
                    <p className="text-sm text-gray-600">Ukuaji: <span className="font-bold text-orange-600">+{member.growth}%</span></p>
                  </div>
                  <div className="mt-3 bg-gradient-to-r from-blue-100 to-blue-50 p-2 rounded">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: `${Math.min((member.contributions / 520000) * 100, 100)}%`}}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notes Section */}
        <div className="bg-yellow-50 p-4 sm:p-6 rounded-lg border-l-4 border-yellow-400">
          <h3 className="text-lg font-bold text-gray-800 mb-2">Maelezo Kuhusu Ripoti</h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>✓ Ripoti ya Mwezi: Inaonyesha matoleo yaliyoingizwa kwa kila mwezi</li>
            <li>✓ Ripoti ya Wanachama: Jina la mwanachama, jumla, kuingia, na ukuaji wa kawaida</li>
            <li>✓ Ripoti ya Ukuaji: Inaonyesha mwelekeo wa matoleo kwa mwaka muktamali</li>
            <li>✓ Ripoti ya Mchanganyiko: Asilimia ya matoleo kwa aina tofauti (Wanachama, Jengo, Matukio, nk.)</li>
            <li>✓ Wastani umehesabiwa kulingana na jumla ya matoleo / idadi ya kuingia</li>
            <li>✓ Taarifa hii inaweza kudownloadika kwa PDF kwa ajili ya kuhifadhi na kuandaa ripoti</li>
            <li>✓ Kila ripoti inaweza kupigia chapa kwa kutumia kazi ya chapa ya kivinjari</li>
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <Button 
          onClick={handleGeneratePDF}
          className="flex-1 bg-green-600 hover:bg-green-700 flex items-center justify-center gap-2"
        >
          <Download className="h-5 w-5" />
          <span>Download PDF Report</span>
        </Button>
        <Button 
          onClick={() => window.print()}
          className="flex-1 bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2"
        >
          <span>🖨️</span>
          <span>Chapisha Ripoti</span>
        </Button>
      </div>

      {/* Footer */}
      <div className="text-center text-xs sm:text-sm text-gray-500 py-4">
        <p>© {new Date().getFullYear()} KKKT KIPUNGUNI "B" - Mfumo wa Usimamizi wa Kanisa</p>
      </div>
    </div>
  );
};

export default MatoleoReports;
