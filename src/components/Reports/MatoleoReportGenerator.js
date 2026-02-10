import React, { useState } from 'react';
import { X, Download, BarChart3, LineChart as LineChartIcon } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';

const MatoleoReportGenerator = ({ matoleo, onClose }) => {
  const [filterType, setFilterType] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [exportFormat, setExportFormat] = useState('chart');

  const filterData = () => {
    let filtered = matoleo;
    
    if (filterType === 'date_range' && startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      filtered = matoleo.filter(m => {
        const mDate = new Date(m.date);
        return mDate >= start && mDate <= end;
      });
    }
    
    return filtered;
  };

  const prepareChartData = () => {
    const filtered = filterData();
    
    // Group by date for line chart
    const dateMap = {};
    filtered.forEach(m => {
      const date = m.date || 'Unknown';
      if (!dateMap[date]) {
        dateMap[date] = { date, total: 0, count: 0 };
      }
      dateMap[date].total += m.amount || 0;
      dateMap[date].count += 1;
    });

    return Object.values(dateMap).sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const prepareCategoryData = () => {
    const filtered = filterData();
    
    // Group by type
    const typeMap = {};
    filtered.forEach(m => {
      const type = m.type || 'Other';
      if (!typeMap[type]) {
        typeMap[type] = { name: type, value: 0, count: 0 };
      }
      typeMap[type].value += m.amount || 0;
      typeMap[type].count += 1;
    });

    return Object.values(typeMap);
  };

  const exportToExcel = () => {
    const filtered = filterData();
    
    const worksheetData = [
      ['RIPOTI YA MATOLEO', '', '', '', ''],
      ['Tarehe ya Tengeneza:', new Date().toLocaleString(), '', '', ''],
      ['Jumla ya Rekodi:', filtered.length, '', '', ''],
      ['Jumla ya Kiasi:', filtered.reduce((sum, m) => sum + (m.amount || 0), 0), '', '', ''],
      ['', '', '', '', ''],
      ['Tarehe', 'Mwanachama', 'Kiasi', 'Aina', 'Maelezo']
    ];

    filtered.forEach(m => {
      worksheetData.push([
        m.date || '',
        m.memberName || '',
        m.amount || 0,
        m.type || '',
        m.description || ''
      ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    
    // Set column widths
    worksheet['!cols'] = [
      { wch: 12 },
      { wch: 20 },
      { wch: 12 },
      { wch: 15 },
      { wch: 20 }
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Matoleo');
    
    XLSX.writeFile(workbook, `matoleo_report_${new Date().toISOString().split('T')[0]}.xlsx`);
    toast.success('Ripoti ya Excel imetengenezwa');
  };

  const chartData = prepareChartData();
  const categoryData = prepareCategoryData();

  if (exportFormat === 'chart') {
    return (
      <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl bg-slate-800 border-white/10 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">Ripoti ya Matoleo - Kuonyesha Grafu</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Filter Controls */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-4 space-y-3">
              <label className="text-white text-sm font-medium">Kichujio</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              >
                <option value="all" className="bg-slate-800">Zote</option>
                <option value="date_range" className="bg-slate-800">Kiasi cha Tarehe</option>
              </select>

              {filterType === 'date_range' && (
                <>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                    placeholder="Tarehe ya Mwanzo"
                  />
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                    placeholder="Tarehe ya Mwisho"
                  />
                </>
              )}
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/30">
                <p className="text-blue-300 text-sm">Jumla ya Rekodi</p>
                <p className="text-2xl font-bold text-white">{filterData().length}</p>
              </Card>
              <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-400/30">
                <p className="text-green-300 text-sm">Jumla ya Kiasi</p>
                <p className="text-2xl font-bold text-white">TZS {(filterData().reduce((sum, m) => sum + (m.amount || 0), 0) / 1000).toFixed(0)}K</p>
              </Card>
              <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-400/30">
                <p className="text-purple-300 text-sm">Wastani wa Kiasi</p>
                <p className="text-2xl font-bold text-white">TZS {filterData().length > 0 ? (filterData().reduce((sum, m) => sum + (m.amount || 0), 0) / filterData().length / 1000).toFixed(0) : 0}K</p>
              </Card>
            </div>

            {/* Line Chart */}
            <Card className="bg-white/5 border-white/10 p-4">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <LineChartIcon className="h-5 w-5" />
                Matoleo kwa Tarehe (Line Graph)
              </h4>
              <div className="bg-white/5 rounded-lg p-4" style={{ width: '100%', height: 400 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="date" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #666' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="total" 
                      stroke="#3b82f6" 
                      dot={{ fill: '#3b82f6' }}
                      name="Jumla ya Kiasi"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Bar Chart */}
            <Card className="bg-white/5 border-white/10 p-4">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Matoleo kwa Aina (Bar Graph)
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
                    <Bar 
                      dataKey="value" 
                      fill="#10b981"
                      name="Jumla ya Kiasi"
                    />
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
          <h3 className="text-xl font-bold text-white">Ripoti ya Matoleo - Data</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-white text-sm">
            <thead className="bg-white/10">
              <tr>
                <th className="px-4 py-3 text-left">Tarehe</th>
                <th className="px-4 py-3 text-left">Mwanachama</th>
                <th className="px-4 py-3 text-left">Kiasi</th>
                <th className="px-4 py-3 text-left">Aina</th>
                <th className="px-4 py-3 text-left">Maelezo</th>
              </tr>
            </thead>
            <tbody>
              {filterData().map(m => (
                <tr key={m.id} className="border-t border-white/10 hover:bg-white/5">
                  <td className="px-4 py-3">{m.date}</td>
                  <td className="px-4 py-3">{m.memberName}</td>
                  <td className="px-4 py-3 font-semibold">TZS {m.amount?.toLocaleString()}</td>
                  <td className="px-4 py-3">{m.type}</td>
                  <td className="px-4 py-3">{m.description}</td>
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

export default MatoleoReportGenerator;
