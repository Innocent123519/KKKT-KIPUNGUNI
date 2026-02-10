import React, { useState } from 'react';
import { X, Download, BarChart3, LineChart as LineChartIcon } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';

const FinanceReportGenerator = ({ financeData, onClose }) => {
  const [filterType, setFilterType] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [exportFormat, setExportFormat] = useState('chart');
  const [categoryFilter, setCategoryFilter] = useState('');

  const filterData = () => {
    let filtered = financeData;
    
    if (filterType === 'date_range' && startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      filtered = filtered.filter(f => {
        const fDate = new Date(f.date);
        return fDate >= start && fDate <= end;
      });
    }
    
    if (categoryFilter) {
      filtered = filtered.filter(f => f.category === categoryFilter);
    }
    
    return filtered;
  };

  const prepareTimeSeriesData = () => {
    const filtered = filterData();
    const dateMap = {};
    
    filtered.forEach(f => {
      const date = f.date || 'Unknown';
      if (!dateMap[date]) {
        dateMap[date] = { date, income: 0, expense: 0, net: 0 };
      }
      if (f.type === 'income') {
        dateMap[date].income += f.amount || 0;
      } else {
        dateMap[date].expense += f.amount || 0;
      }
      dateMap[date].net = dateMap[date].income - dateMap[date].expense;
    });

    return Object.values(dateMap).sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const prepareCategoryData = () => {
    const filtered = filterData();
    const categoryMap = {};
    
    filtered.forEach(f => {
      const category = f.category || 'Other';
      if (!categoryMap[category]) {
        categoryMap[category] = { name: category, value: 0, count: 0 };
      }
      categoryMap[category].value += f.amount || 0;
      categoryMap[category].count += 1;
    });

    return Object.values(categoryMap);
  };

  const getCategories = () => {
    return [...new Set(financeData.map(f => f.category || 'Other'))];
  };

  const calculateStats = () => {
    const filtered = filterData();
    const income = filtered.filter(f => f.type === 'income').reduce((sum, f) => sum + (f.amount || 0), 0);
    const expense = filtered.filter(f => f.type === 'expense').reduce((sum, f) => sum + (f.amount || 0), 0);
    return { income, expense, balance: income - expense, count: filtered.length };
  };

  const exportToExcel = () => {
    const filtered = filterData();
    const stats = calculateStats();
    
    const worksheetData = [
      ['RIPOTI YA FEDHA', '', '', '', '', ''],
      ['Tarehe ya Tengeneza:', new Date().toLocaleString(), '', '', '', ''],
      ['Jumla ya Rekodi:', filtered.length, '', '', '', ''],
      ['Jumla ya Mapato:', stats.income, '', '', '', ''],
      ['Jumla ya Gharama:', stats.expense, '', '', '', ''],
      ['Salio:', stats.balance, '', '', '', ''],
      ['', '', '', '', '', ''],
      ['Tarehe', 'Aina', 'Kategori', 'Kiasi', 'Maelezo', '']
    ];

    filtered.forEach(f => {
      worksheetData.push([
        f.date || '',
        f.type || '',
        f.category || '',
        f.amount || 0,
        f.description || '',
        ''
      ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    
    // Set column widths
    worksheet['!cols'] = [
      { wch: 12 },
      { wch: 10 },
      { wch: 15 },
      { wch: 12 },
      { wch: 20 },
      { wch: 5 }
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Fedha');
    
    XLSX.writeFile(workbook, `finance_report_${new Date().toISOString().split('T')[0]}.xlsx`);
    toast.success('Ripoti ya Excel imetengenezwa');
  };

  const stats = calculateStats();
  const timeSeriesData = prepareTimeSeriesData();
  const categoryData = prepareCategoryData();
  const categories = getCategories();

  if (exportFormat === 'chart') {
    return (
      <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-5xl bg-slate-800 border-white/10 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">Ripoti ya Fedha - Kuonyesha Grafu</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Filter Controls */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-4 space-y-3">
              <label className="text-white text-sm font-medium">Kichujio</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                  >
                    <option value="all" className="bg-slate-800">Zote</option>
                    <option value="date_range" className="bg-slate-800">Kiasi cha Tarehe</option>
                  </select>
                </div>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                >
                  <option value="" className="bg-slate-800">Kategori Zote</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat} className="bg-slate-800">{cat}</option>
                  ))}
                </select>
              </div>

              {filterType === 'date_range' && (
                <>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                  />
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                  />
                </>
              )}
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/30">
                <p className="text-blue-300 text-sm">Jumla ya Mapato</p>
                <p className="text-2xl font-bold text-white">TZS {(stats.income / 1000).toFixed(0)}K</p>
              </Card>
              <Card className="bg-gradient-to-br from-red-500/20 to-red-600/20 border-red-400/30">
                <p className="text-red-300 text-sm">Jumla ya Gharama</p>
                <p className="text-2xl font-bold text-white">TZS {(stats.expense / 1000).toFixed(0)}K</p>
              </Card>
              <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-400/30">
                <p className="text-green-300 text-sm">Salio</p>
                <p className="text-2xl font-bold text-white">TZS {(stats.balance / 1000).toFixed(0)}K</p>
              </Card>
              <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-400/30">
                <p className="text-purple-300 text-sm">Jumla ya Rekodi</p>
                <p className="text-2xl font-bold text-white">{stats.count}</p>
              </Card>
            </div>

            {/* Line Chart - Time Series */}
            <Card className="bg-white/5 border-white/10 p-4">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <LineChartIcon className="h-5 w-5" />
                Fedha kwa Tarehe (Trends)
              </h4>
              <div className="bg-white/5 rounded-lg p-4" style={{ width: '100%', height: 400 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="date" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #666' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="income" stroke="#10b981" name="Mapato" />
                    <Line type="monotone" dataKey="expense" stroke="#ef4444" name="Gharama" />
                    <Line type="monotone" dataKey="net" stroke="#3b82f6" name="Salio" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Bar Chart - Category Breakdown */}
            <Card className="bg-white/5 border-white/10 p-4">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Fedha kwa Kategori
              </h4>
              <div className="bg-white/5 rounded-lg p-4" style={{ width: '100%', height: 400 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="name" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #666' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Bar dataKey="value" fill="#3b82f6" name="Jumla" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={exportToExcel}
                className="flex-1 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold flex items-center justify-center gap-2"
              >
                <Download className="h-4 w-4" /> Hifadhi kwa Excel
              </Button>
              <Button
                onClick={() => setExportFormat('data')}
                className="flex-1 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold flex items-center justify-center gap-2"
              >
                <Download className="h-4 w-4" /> Angalia Data
              </Button>
              <Button
                onClick={onClose}
                className="flex-1 py-2 bg-gray-600 text-white rounded-lg font-semibold"
              >
                Funga
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  // Data view
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl bg-slate-800 border-white/10 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white">Ripoti ya Fedha - Data</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-white text-sm">
            <thead className="bg-white/10">
              <tr>
                <th className="px-4 py-3 text-left">Tarehe</th>
                <th className="px-4 py-3 text-left">Aina</th>
                <th className="px-4 py-3 text-left">Kategori</th>
                <th className="px-4 py-3 text-left">Kiasi</th>
                <th className="px-4 py-3 text-left">Maelezo</th>
              </tr>
            </thead>
            <tbody>
              {filterData().map(f => (
                <tr key={f.id} className="border-t border-white/10 hover:bg-white/5">
                  <td className="px-4 py-3">{f.date}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${f.type === 'income' ? 'bg-green-500/30 text-green-300' : 'bg-red-500/30 text-red-300'}`}>
                      {f.type === 'income' ? 'Mapato' : 'Gharama'}
                    </span>
                  </td>
                  <td className="px-4 py-3">{f.category}</td>
                  <td className="px-4 py-3 font-semibold">TZS {f.amount?.toLocaleString()}</td>
                  <td className="px-4 py-3">{f.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex gap-3 pt-4 mt-4 border-t border-white/10">
          <Button
            onClick={exportToExcel}
            className="flex-1 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold"
          >
            <Download className="h-4 w-4" /> Hifadhi Excel
          </Button>
          <Button
            onClick={() => setExportFormat('chart')}
            className="flex-1 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold"
          >
            <BarChart3 className="h-4 w-4" /> Grafu
          </Button>
          <Button
            onClick={onClose}
            className="flex-1 py-2 bg-gray-600 text-white rounded-lg font-semibold"
          >
            Funga
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default FinanceReportGenerator;
