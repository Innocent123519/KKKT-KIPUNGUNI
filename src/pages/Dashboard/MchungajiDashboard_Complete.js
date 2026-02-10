import React, { useState, useEffect } from 'react';
import { Plus, Trash2, FileText, BarChart3, Users, Edit2, Download, X } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';
import MatoleoReportGenerator from '../../components/Reports/MatoleoReportGenerator';

const MchungajiDashboard = () => {
  const [members, setMembers] = useState([]);
  const [elders, setElders] = useState([]);
  const [matoleo, setMatoleo] = useState([]);

  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddElder, setShowAddElder] = useState(false);
  const [showAddMatoleo, setShowAddMatoleo] = useState(false);
  const [showGenerateReport, setShowGenerateReport] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    const storedMembers = JSON.parse(localStorage.getItem('registered_msharika_users') || '[]');
    const storedElders = JSON.parse(localStorage.getItem('elders_list') || '[]');
    const storedMatoleo = JSON.parse(localStorage.getItem('matoleo_records') || '[]');

    setMembers(storedMembers);
    setElders(storedElders);
    setMatoleo(storedMatoleo);
  };

  // Member CRUD
  const handleAddMember = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    if (editingItem?.type === 'member') {
      const updated = members.map(m => m.id === editingItem.id ? {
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
    setEditingItem(null);
    e.target.reset();
  };

  const handleDeleteMember = (id) => {
    const updated = members.filter(m => m.id !== id);
    setMembers(updated);
    localStorage.setItem('registered_msharika_users', JSON.stringify(updated));
    toast.success('Mwanachama wamefutwa');
  };

  // Elder CRUD
  const handleAddElder = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    if (editingItem?.type === 'elder') {
      const updated = elders.map(e => e.id === editingItem.id ? {
        ...e,
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        role: formData.get('role'),
        status: formData.get('status')
      } : e);
      setElders(updated);
      localStorage.setItem('elders_list', JSON.stringify(updated));
      toast.success('Mzee amesasishwa');
    } else {
      const newElder = {
        id: Date.now(),
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        role: formData.get('role'),
        status: 'Active',
        joinDate: new Date().toISOString().split('T')[0]
      };
      const updated = [...elders, newElder];
      setElders(updated);
      localStorage.setItem('elders_list', JSON.stringify(updated));
      toast.success('Mzee ameongezwa');
    }
    setShowAddElder(false);
    setEditingItem(null);
    e.target.reset();
  };

  const handleDeleteElder = (id) => {
    const updated = elders.filter(e => e.id !== id);
    setElders(updated);
    localStorage.setItem('elders_list', JSON.stringify(updated));
    toast.success('Mzee wamefutwa');
  };

  // Matoleo CRUD
  const handleAddMatoleo = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    if (editingItem?.type === 'matoleo') {
      const updated = matoleo.map(m => m.id === editingItem.id ? {
        ...m,
        memberName: formData.get('memberName'),
        amount: parseFloat(formData.get('amount')),
        type: formData.get('type'),
        date: formData.get('date'),
        description: formData.get('description')
      } : m);
      setMatoleo(updated);
      localStorage.setItem('matoleo_records', JSON.stringify(updated));
      toast.success('Matoleo yamesasishwa');
    } else {
      const newMatoleo = {
        id: Date.now(),
        memberName: formData.get('memberName'),
        amount: parseFloat(formData.get('amount')),
        type: formData.get('type'),
        date: formData.get('date'),
        description: formData.get('description')
      };
      const updated = [...matoleo, newMatoleo];
      setMatoleo(updated);
      localStorage.setItem('matoleo_records', JSON.stringify(updated));
      toast.success('Matoleo yameongezwa');
    }
    setShowAddMatoleo(false);
    setEditingItem(null);
    e.target.reset();
  };

  const handleDeleteMatoleo = (id) => {
    const updated = matoleo.filter(m => m.id !== id);
    setMatoleo(updated);
    localStorage.setItem('matoleo_records', JSON.stringify(updated));
    toast.success('Matoleo yamefutwa');
  };

  const totalMatoleo = matoleo.reduce((sum, m) => sum + m.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard ya Mchungaji</h1>
          <p className="text-blue-300">Simamia wanajama na huduma za kanisa</p>
        </div>

        {/* Stats */}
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

          <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm font-medium">Wazee</p>
                <p className="text-3xl font-bold text-white">{elders.length}</p>
              </div>
              <Users className="h-10 w-10 text-purple-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-300 text-sm font-medium">Matoleo Jumla</p>
                <p className="text-3xl font-bold text-white">TZS {(totalMatoleo / 1000).toFixed(0)}K</p>
              </div>
              <FileText className="h-10 w-10 text-green-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border-orange-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-300 text-sm font-medium">Ripoti</p>
                <p className="text-3xl font-bold text-white">{matoleo.length}</p>
              </div>
              <BarChart3 className="h-10 w-10 text-orange-400 opacity-50" />
            </div>
          </Card>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Button
            onClick={() => {
              setEditingItem(null);
              setShowAddMember(true);
            }}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="h-5 w-5" /> Ongeza Mwanachama
          </Button>

          <Button
            onClick={() => {
              setEditingItem(null);
              setShowAddElder(true);
            }}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="h-5 w-5" /> Ongeza Mzee
          </Button>

          <Button
            onClick={() => {
              setEditingItem(null);
              setShowAddMatoleo(true);
            }}
            className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="h-5 w-5" /> Ongeza Matoleo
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
                {members.map(member => (
                  <tr key={member.id} className="border-t border-white/10 hover:bg-white/5">
                    <td className="px-4 py-3">{member.firstName} {member.lastName}</td>
                    <td className="px-4 py-3">{member.email}</td>
                    <td className="px-4 py-3">{member.phone || '-'}</td>
                    <td className="px-4 py-3 text-sm">{member.joinDate}</td>
                    <td className="px-4 py-3">
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">
                        {member.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setEditingItem({ ...member, type: 'member' });
                          setShowAddMember(true);
                        }}
                        className="text-blue-400 hover:text-blue-300"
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

        {/* Elders Section */}
        <Card className="mb-8 bg-white/5 border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">Wazee wa Kanisa ({elders.length})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-4 py-3 text-left">Jina</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Jukumu</th>
                  <th className="px-4 py-3 text-left">Hali</th>
                  <th className="px-4 py-3 text-center">Vitendo</th>
                </tr>
              </thead>
              <tbody>
                {elders.map(elder => (
                  <tr key={elder.id} className="border-t border-white/10 hover:bg-white/5">
                    <td className="px-4 py-3">{elder.firstName} {elder.lastName}</td>
                    <td className="px-4 py-3">{elder.email}</td>
                    <td className="px-4 py-3">{elder.role}</td>
                    <td className="px-4 py-3">
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                        {elder.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setEditingItem({ ...elder, type: 'elder' });
                          setShowAddElder(true);
                        }}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteElder(elder.id)}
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

        {/* Matoleo Section */}
        <Card className="bg-white/5 border-white/10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-white">Matoleo ({matoleo.length})</h2>
            <Button
              onClick={() => setShowGenerateReport(true)}
              className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg flex items-center gap-2"
            >
              <Download className="h-4 w-4" /> Tengeneza Ripoti
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-4 py-3 text-left">Tarehe</th>
                  <th className="px-4 py-3 text-left">Mwanachama</th>
                  <th className="px-4 py-3 text-left">Kiasi</th>
                  <th className="px-4 py-3 text-left">Aina</th>
                  <th className="px-4 py-3 text-center">Vitendo</th>
                </tr>
              </thead>
              <tbody>
                {matoleo.map(m => (
                  <tr key={m.id} className="border-t border-white/10 hover:bg-white/5">
                    <td className="px-4 py-3">{m.date}</td>
                    <td className="px-4 py-3">{m.memberName}</td>
                    <td className="px-4 py-3 font-semibold">TZS {m.amount.toLocaleString()}</td>
                    <td className="px-4 py-3">{m.type}</td>
                    <td className="px-4 py-3 text-center flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setEditingItem({ ...m, type: 'matoleo' });
                          setShowAddMatoleo(true);
                        }}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteMatoleo(m.id)}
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
                {editingItem?.type === 'member' ? 'Hariri Mwanachama' : 'Ongeza Mwanachama'}
              </h3>
              <button onClick={() => {
                setShowAddMember(false);
                setEditingItem(null);
              }} className="text-gray-400 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleAddMember} className="space-y-4">
              <input
                type="text"
                name="firstName"
                placeholder="Jina la Kwanza"
                defaultValue={editingItem?.firstName}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Jina la Ukoo"
                defaultValue={editingItem?.lastName}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Barua pepe"
                defaultValue={editingItem?.email}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Simu"
                defaultValue={editingItem?.phone}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
              />
              <select
                name="status"
                defaultValue={editingItem?.status || 'Active'}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              >
                <option value="Active" className="bg-slate-800">Amilifu</option>
                <option value="Inactive" className="bg-slate-800">Hapana Amilifu</option>
              </select>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded-lg">
                  {editingItem?.type === 'member' ? 'Sasisha' : 'Ongeza'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowAddMember(false);
                    setEditingItem(null);
                  }}
                  className="flex-1 py-2 bg-gray-600 text-white rounded-lg"
                >
                  Funga
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Add/Edit Elder Modal */}
      {showAddElder && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md bg-slate-800 border-white/10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">
                {editingItem?.type === 'elder' ? 'Hariri Mzee' : 'Ongeza Mzee wa Kanisa'}
              </h3>
              <button onClick={() => {
                setShowAddElder(false);
                setEditingItem(null);
              }} className="text-gray-400 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleAddElder} className="space-y-4">
              <input
                type="text"
                name="firstName"
                placeholder="Jina la Kwanza"
                defaultValue={editingItem?.firstName}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Jina la Ukoo"
                defaultValue={editingItem?.lastName}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Barua pepe"
                defaultValue={editingItem?.email}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <select
                name="role"
                defaultValue={editingItem?.role || 'Mzee'}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              >
                <option value="Mzee" className="bg-slate-800">Mzee</option>
                <option value="Mchungaji Msaada" className="bg-slate-800">Mchungaji Msaada</option>
                <option value="Khadhi" className="bg-slate-800">Khadhi</option>
              </select>
              <select
                name="status"
                defaultValue={editingItem?.status || 'Active'}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              >
                <option value="Active" className="bg-slate-800">Amilifu</option>
                <option value="Inactive" className="bg-slate-800">Hapana Amilifu</option>
              </select>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1 py-2 bg-purple-600 text-white rounded-lg">
                  {editingItem?.type === 'elder' ? 'Sasisha' : 'Ongeza'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowAddElder(false);
                    setEditingItem(null);
                  }}
                  className="flex-1 py-2 bg-gray-600 text-white rounded-lg"
                >
                  Funga
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Add/Edit Matoleo Modal */}
      {showAddMatoleo && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md bg-slate-800 border-white/10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">
                {editingItem?.type === 'matoleo' ? 'Hariri Matoleo' : 'Ongeza Matoleo'}
              </h3>
              <button onClick={() => {
                setShowAddMatoleo(false);
                setEditingItem(null);
              }} className="text-gray-400 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleAddMatoleo} className="space-y-4">
              <input
                type="text"
                name="memberName"
                placeholder="Jina la Mwanachama"
                defaultValue={editingItem?.memberName}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <input
                type="number"
                name="amount"
                placeholder="Kiasi (TZS)"
                step="0.01"
                defaultValue={editingItem?.amount}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <select
                name="type"
                defaultValue={editingItem?.type || 'Matoleo'}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              >
                <option value="Matoleo" className="bg-slate-800">Matoleo</option>
                <option value="Ahadi" className="bg-slate-800">Ahadi</option>
                <option value="Huduma" className="bg-slate-800">Huduma</option>
              </select>
              <input
                type="date"
                name="date"
                defaultValue={editingItem?.date}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
                required
              />
              <textarea
                name="description"
                placeholder="Maelezo"
                defaultValue={editingItem?.description}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
              />

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1 py-2 bg-green-600 text-white rounded-lg">
                  {editingItem?.type === 'matoleo' ? 'Sasisha' : 'Ongeza'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowAddMatoleo(false);
                    setEditingItem(null);
                  }}
                  className="flex-1 py-2 bg-gray-600 text-white rounded-lg"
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

export default MchungajiDashboard;
