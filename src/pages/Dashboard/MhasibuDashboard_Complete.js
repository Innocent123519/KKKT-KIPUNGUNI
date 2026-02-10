import React, { useState, useEffect } from 'react';
import { BarChart3, Download, FileText, TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';
import FinanceReportGenerator from '../../components/Reports/FinanceReportGenerator';

const MhasibuDashboard = () => {
  const [finance, setFinance] = useState([]);
  const [matoleo, setMatoleo] = useState([]);
  const [showGenerateReport, setShowGenerateReport] = useState(false);

  useEffect(() => {
    loadFinanceData();
  }, []);

  const loadFinanceData = () => {
    const storedFinance = JSON.parse(localStorage.getItem('finance_records') || '[]');
    const storedMatoleo = JSON.parse(localStorage.getItem('matoleo_records') || '[]');

    setFinance(storedFinance);
    setMatoleo(storedMatoleo);
  };

  const totalIncome = finance
    .filter(f => f.type === 'income')
    .reduce((sum, f) => sum + f.amount, 0);

  const totalExpense = finance
    .filter(f => f.type === 'expense')
    .reduce((sum, f) => sum + f.amount, 0);

  const balance = totalIncome - totalExpense;

  const totalMatoleo = matoleo.reduce((sum, m) => sum + m.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard ya Mhasibu</h1>
          <p className="text-emerald-300">Simamia mapato na matumizi ya kanisa</p>
        </div>

        {/* Financial Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-300 text-sm font-medium">Mapato Jumla</p>
                <p className="text-3xl font-bold text-white">TZS {(totalIncome / 1000000).toFixed(2)}M</p>
              </div>
              <TrendingUp className="h-10 w-10 text-green-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-red-500/20 to-red-600/20 border-red-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-300 text-sm font-medium">Matumizi Jumla</p>
                <p className="text-3xl font-bold text-white">TZS {(totalExpense / 1000000).toFixed(2)}M</p>
              </div>
              <TrendingDown className="h-10 w-10 text-red-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-300 text-sm font-medium">Mngiso/Kupungua</p>
                <p className={`text-3xl font-bold ${balance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  TZS {(balance / 1000000).toFixed(2)}M
                </p>
              </div>
              <BarChart3 className="h-10 w-10 text-blue-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm font-medium">Matoleo Jumla</p>
                <p className="text-3xl font-bold text-white">TZS {(totalMatoleo / 1000000).toFixed(2)}M</p>
              </div>
              <FileText className="h-10 w-10 text-purple-400 opacity-50" />
            </div>
          </Card>
        </div>

        {/* Generate Report Button */}
        <div className="mb-8">
          <Button
            onClick={() => setShowGenerateReport(true)}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Download className="h-5 w-5" /> Tengeneza Ripoti ya Fedha
          </Button>
        </div>

        {/* Finance Records */}
        <Card className="mb-8 bg-white/5 border-white/10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-white">Rekodi za Fedha ({finance.length})</h2>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">
                Mapato: {finance.filter(f => f.type === 'income').length}
              </span>
              <span className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-sm">
                Matumizi: {finance.filter(f => f.type === 'expense').length}
              </span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-white text-sm">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-4 py-3 text-left">Tarehe</th>
                  <th className="px-4 py-3 text-left">Aina</th>
                  <th className="px-4 py-3 text-left">Kategoria</th>
                  <th className="px-4 py-3 text-left">Kiasi</th>
                  <th className="px-4 py-3 text-left">Maelezo</th>
                </tr>
              </thead>
              <tbody>
                {finance.map(record => (
                  <tr key={record.id} className="border-t border-white/10 hover:bg-white/5">
                    <td className="px-4 py-3">{record.date}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        record.type === 'income' 
                          ? 'bg-green-500/20 text-green-300' 
                          : 'bg-red-500/20 text-red-300'
                      }`}>
                        {record.type === 'income' ? 'Mapato' : 'Matumizi'}
                      </span>
                    </td>
                    <td className="px-4 py-3">{record.category || '-'}</td>
                    <td className="px-4 py-3 font-semibold">TZS {record.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 max-w-xs truncate">{record.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Matoleo Summary */}
        <Card className="bg-white/5 border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">Muhtasari wa Matoleo ({matoleo.length})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-white text-sm">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-4 py-3 text-left">Tarehe</th>
                  <th className="px-4 py-3 text-left">Mwanachama</th>
                  <th className="px-4 py-3 text-left">Aina</th>
                  <th className="px-4 py-3 text-right">Kiasi</th>
                </tr>
              </thead>
              <tbody>
                {matoleo.slice(0, 15).map(m => (
                  <tr key={m.id} className="border-t border-white/10 hover:bg-white/5">
                    <td className="px-4 py-3">{m.date}</td>
                    <td className="px-4 py-3">{m.memberName}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs">
                        {m.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">TZS {m.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Generate Report Modal - with Charts and Excel */}
      {showGenerateReport && (
        <FinanceReportGenerator 
          financeData={finance} 
          onClose={() => setShowGenerateReport(false)}
        />
      )}
    </div>
  );
};

export default MhasibuDashboard;
