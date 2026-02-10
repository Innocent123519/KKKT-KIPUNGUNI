import React, { useState, useEffect } from 'react';
import { Plus, Trash2, FileText, BarChart3, Users, Edit2, Download, TrendingUp, X } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';
import MatoleoReportGenerator from '../../components/Reports/MatoleoReportGenerator';

const AdminDashboard = () => {
  const [members, setMembers] = useState([]);
  const [finance, setFinance] = useState([]);
  const [matoleo, setMatoleo] = useState([]);
  
  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddFinance, setShowAddFinance] = useState(false);
  const [showGenerateReport, setShowGenerateReport] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    const storedMembers = JSON.parse(localStorage.getItem('registered_msharika_users') || '[]');
    const storedMatoleo = JSON.parse(localStorage.getItem('matoleo_records') || '[]');
    const storedFinance = JSON.parse(localStorage.getItem('finance_records') || '[]');
    
    setMembers(storedMembers);
    setMatoleo(storedMatoleo);
    setFinance(storedFinance);
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    if (editingMember) {
      const updated = members.map(m => m.id === editingMember.id ? {
        ...m,
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        status: formData.get('status')
      } : m);
      setMembers(updated);
      localStorage.setItem('registered_msharika_users', JSON.stringify(updated));
      toast.success('Mwanachama amesasishwa');
      setEditingMember(null);
    } else {
      const newMember = {
        id: Date.now(),
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        status: 'Active',
        joinDate: new Date().toISOString().split('T')[0]
      };
      const updated = [...members, newMember];
      setMembers(updated);
      localStorage.setItem('registered_msharika_users', JSON.stringify(updated));
      toast.success('Mwanachama ameongezwa');
    }
    setShowAddMember(false);
    e.target.reset();
  };

  const handleDeleteMember = (id) => {
    const updated = members.filter(m => m.id !== id);
    setMembers(updated);
    localStorage.setItem('registered_msharika_users', JSON.stringify(updated));
    toast.success('Mwanachama wamefutwa');
  };

  const handleAddFinance = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newFinance = {
      id: Date.now(),
      type: formData.get('type'),
      amount: parseFloat(formData.get('amount')),
      description: formData.get('description'),
      date: formData.get('date'),
      category: formData.get('category')
    };
    const updated = [...finance, newFinance];
    setFinance(updated);
    localStorage.setItem('finance_records', JSON.stringify(updated));
    toast.success('Ingizo la fedha limeongezwa');
    setShowAddFinance(false);
    e.target.reset();
  };

  const totalBalance = finance.reduce((sum, f) => {
    return f.type === 'income' ? sum + f.amount : sum - f.amount;
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard ya Admin</h1>
          <p className="text-blue-300">Simamia kanisa lako kwa ufanisi</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-300 text-sm font-medium">Wanajama</p>
                <p className="text-3xl font-bold text-white">{members.length}</p>
              </div>
              <Users className="h-10 w-10 text-blue-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-300 text-sm font-medium">Mapato Jumla</p>
                <p className="text-3xl font-bold text-white">TZS {(totalBalance / 1000000).toFixed(1)}M</p>
              </div>
              <TrendingUp className="h-10 w-10 text-green-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm font-medium">Matoleo</p>
                <p className="text-3xl font-bold text-white">{matoleo.length}</p>
              </div>
              <FileText className="h-10 w-10 text-purple-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border-orange-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-300 text-sm font-medium">Ripoti</p>
                <p className="text-3xl font-bold text-white">{finance.length}</p>
              </div>
              <BarChart3 className="h-10 w-10 text-orange-400 opacity-50" />
            </div>
          </Card>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Button
            onClick={() => {
              setShowAddMember(true);
              setEditingMember(null);
            }}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="h-5 w-5" /> Ongeza Mwanachama
          </Button>
          
          <Button
            onClick={() => setShowAddFinance(true)}
            className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="h-5 w-5" /> Ingizo la Fedha
          </Button>

          <Button
            onClick={() => setShowGenerateReport(true)}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Download className="h-5 w-5" /> Tengeneza Ripoti
          </Button>
        </div>

        {/* Members Section */}
        <Card className="mb-8 bg-white/5 border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">Wanajama ({members.length})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-4 py-3 text-left">Jina</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Simu</th>
                  <th className="px-4 py-3 text-left">Tarehe</th>
                  <th className="px-4 py-3 text-left">Hali</th>
                  <th className="px-4 py-3 text-center">Vitendo</th>
                </tr>
              </thead>
              <tbody>
                {members.slice(0, 10).map(member => (
                  <tr key={member.id} className="border-t border-white/10 hover:bg-white/5">
                    <td className="px-4 py-3">{member.firstName} {member.lastName}</td>
                    <td className="px-4 py-3 text-sm">{member.email}</td>
                    <td className="px-4 py-3 text-sm">{member.phone || '-'}</td>
                    <td className="px-4 py-3 text-sm">{member.joinDate}</td>
                    <td className="px-4 py-3">
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">
                        {member.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => {
                          setEditingMember(member);
                          setShowAddMember(true);
                        }}
                        className="text-blue-400 hover:text-blue-300 mr-3"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteMember(member.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Finance Section */}
        <Card className="bg-white/5 border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">Ingizo la Fedha</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-4 py-3 text-left">Tarehe</th>
                  <th className="px-4 py-3 text-left">Aina</th>
                  <th className="px-4 py-3 text-left">Kiasi</th>
                  <th className="px-4 py-3 text-left">Maelezo</th>
                  <th className="px-4 py-3 text-center">Vitendo</th>
                </tr>
              </thead>
              <tbody>
                {finance.slice(0, 8).map(record => (
                  <tr key={record.id} className="border-t border-white/10 hover:bg-white/5">
                    <td className="px-4 py-3">{record.date}</td>
                    <td className="px-4 py-3">{record.type}</td>
                    <td className="px-4 py-3 font-semibold">TZS {record.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm">{record.description}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => {
                          const updated = finance.filter(f => f.id !== record.id);
                          setFinance(updated);
                          localStorage.setItem('finance_records', JSON.stringify(updated));
                          toast.success('Ingizo limefutwa');
                        }}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Add/Edit Member Modal */}
      {showAddMember && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md bg-slate-800 border-white/10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">
                {editingMember ? 'Hariri Mwanachama' : 'Ongeza Mwanachama Mpya'}
              </h3>
              <button onClick={() => {
                setShowAddMember(false);
                setEditingMember(null);
              }} className="text-gray-400 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleAddMember} className="space-y-4">
              <input
                type="text"
                name="firstName"
                placeholder="Jina la Kwanza"
                defaultValue={editingMember?.firstName}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Jina la Ukoo"
                defaultValue={editingMember?.lastName}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Barua pepe"
                defaultValue={editingMember?.email}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Simu"
                defaultValue={editingMember?.phone}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
              />
              <select
                name="status"
                defaultValue={editingMember?.status || 'Active'}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              >
                <option value="Active" className="bg-slate-800">Amilifu</option>
                <option value="Inactive" className="bg-slate-800">Hapana Amilifu</option>
              </select>
              
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  className="flex-1 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold"
                >
                  {editingMember ? 'Sasisha' : 'Ongeza'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowAddMember(false);
                    setEditingMember(null);
                  }}
                  className="flex-1 py-2 bg-gray-600 text-white rounded-lg font-semibold"
                >
                  Funga
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Add Finance Modal */}
      {showAddFinance && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md bg-slate-800 border-white/10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">Ingizo la Fedha</h3>
              <button onClick={() => setShowAddFinance(false)} className="text-gray-400 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleAddFinance} className="space-y-4">
              <select
                name="type"
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                required
              >
                <option value="" className="bg-slate-800">Chagua Aina</option>
                <option value="income" className="bg-slate-800">Mapato</option>
                <option value="expense" className="bg-slate-800">Matumizi</option>
              </select>
              <input
                type="number"
                name="amount"
                placeholder="Kiasi (TZS)"
                step="0.01"
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <select
                name="category"
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              >
                <option value="" className="bg-slate-800">Chagua Kategoria</option>
                <option value="Matoleo" className="bg-slate-800">Matoleo</option>
                <option value="Huduma" className="bg-slate-800">Huduma</option>
                <option value="Matengenezo" className="bg-slate-800">Matengenezo</option>
              </select>
              <input
                type="date"
                name="date"
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                required
              />
              <textarea
                name="description"
                placeholder="Maelezo"
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
              />
              
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  className="flex-1 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold"
                >
                  Ongeza
                </Button>
                <Button
                  type="button"
                  onClick={() => setShowAddFinance(false)}
                  className="flex-1 py-2 bg-gray-600 text-white rounded-lg font-semibold"
                >
                  Funga
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Generate Report Modal - with Charts and Excel */}
      {showGenerateReport && (
        <MatoleoReportGenerator 
          matoleo={matoleo} 
          onClose={() => setShowGenerateReport(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
