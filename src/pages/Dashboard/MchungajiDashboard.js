import React, { useState } from 'react';
import { Plus, Trash2, FileText, BarChart3, Users, Edit2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';

const MchungajiDashboard = () => {
  const [members, setMembers] = useState([]);
  const [wazee, setWazee] = useState([]);
  const [matoleo, setMatoleo] = useState([]);

  const [showAddMatoleo, setShowAddMatoleo] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddWazee, setShowAddWazee] = useState(false);

  // CRUD for Matoleo (Contributions/Maadhimisho)
  const handleAddMatoleo = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newMatoleo = {
      id: Date.now(),
      member: formData.get('member'),
      amount: parseFloat(formData.get('amount')),
      date: formData.get('date'),
      type: 'Matoleo'
    };
    setMatoleo([...matoleo, newMatoleo]);
    setShowAddMatoleo(false);
    toast.success('Matoleo yameongezwa');
    e.target.reset();
  };

  const handleDeleteMatoleo = (id) => {
    setMatoleo(matoleo.filter(m => m.id !== id));
    toast.success('Matoleo yamefutwa');
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newMember = {
      id: Date.now(),
      name: formData.get('name'),
      status: 'Active',
      joinDate: new Date().toISOString().split('T')[0]
    };
    setMembers([...members, newMember]);
    setShowAddMember(false);
    toast.success('Mwanachama ameongezwa');
    e.target.reset();
  };

  const handleDeleteMember = (id) => {
    setMembers(members.filter(m => m.id !== id));
    toast.success('Mwanachama wamefutwa');
  };

  // CRUD for Wazee wa Kanisa
  const handleAddWazee = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newWazee = {
      id: Date.now(),
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      region: formData.get('region'),
      status: 'Active',
      joinDate: new Date().toISOString().split('T')[0]
    };
    setWazee([...wazee, newWazee]);
    setShowAddWazee(false);
    toast.success('Mzee wa Kanisa ameongezwa');
    e.target.reset();
  };

  const handleDeleteWazee = (id) => {
    setWazee(wazee.filter(w => w.id !== id));
    toast.success('Mzee wa Kanisa wamefutwa');
  };

  const handleUpdateWazee = (id, updatedData) => {
    setWazee(wazee.map(w => w.id === id ? { ...w, ...updatedData } : w));
    toast.success('Taarifa zimebadilishwa');
  };

  const totalMatoleo = matoleo.reduce((sum, m) => sum + m.amount, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard ya Mchungaji</h1>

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
      
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Washirika Wote</h3>
          <p className="text-3xl font-bold text-blue-600">{members.length}</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Jumla ya Matoleo</h3>
          <p className="text-3xl font-bold text-green-600">TZS {totalMatoleo.toLocaleString()}</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Ingizo za Matoleo</h3>
          <p className="text-3xl font-bold text-purple-600">{matoleo.length}</p>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Wazee wa Kanisa</h3>
          <p className="text-3xl font-bold text-orange-600">{wazee.length}</p>
        </Card>
      </div>

      {/* Wazee wa Kanisa Management Section */}
      <Card className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-orange-600" />
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Usimamizi wa Wazee wa Kanisa</h2>
              <p className="text-sm text-gray-500 mt-1">Sajili na hadimu wazee wa kanisa</p>
            </div>
          </div>
          <Button 
            onClick={() => setShowAddWazee(!showAddWazee)}
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700"
          >
            <Plus className="h-4 w-4" /> Mzee Mpya
          </Button>
        </div>

        {/* Add Wazee Form */}
        {showAddWazee && (
          <form onSubmit={handleAddWazee} className="bg-orange-50 p-4 sm:p-6 rounded-lg mb-6 border border-orange-200">
            <h3 className="font-semibold text-gray-800 mb-4">Ongeza Mzee Mpya</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <input
                type="text"
                name="name"
                placeholder="Jina Kamili"
                required
                className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 text-sm"
              />
              <input
                type="email"
                name="email"
                placeholder="Barua Pepe"
                required
                className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 text-sm"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Nambari ya Simu"
                required
                className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 text-sm"
              />
              <input
                type="text"
                name="region"
                placeholder="Wilaya/Kanda"
                required
                className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 text-sm"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <Button type="submit" className="flex-1 bg-orange-600 hover:bg-orange-700 text-sm">
                Hifadhi Mzee
              </Button>
              <Button 
                type="button"
                onClick={() => setShowAddWazee(false)}
                className="flex-1 bg-gray-400 hover:bg-gray-500 text-sm"
              >
                Ghairi
              </Button>
            </div>
          </form>
        )}

        {/* Wazee List */}
        {wazee.length === 0 ? (
          <div className="text-center py-8 sm:py-12 bg-gray-50 rounded-lg">
            <Users className="h-10 sm:h-12 w-10 sm:w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium text-sm sm:text-base">Hakuna wazee wa kanisa wamesajiliwa</p>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">Anza kwa kuongeza mzee mpya</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {wazee.map((w) => (
              <div key={w.id} className="p-3 sm:p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200 hover:shadow-md transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate">{w.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1 truncate">📧 {w.email}</p>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">📱 {w.phone}</p>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">🏘️ {w.region}</p>
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">Hai</span>
                      <span className="text-xs text-gray-500">{w.joinDate}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 sm:gap-2 ml-2 flex-shrink-0">
                    <button
                      onClick={() => {
                        const newName = prompt('Jina Jipya:', w.name);
                        if (newName) handleUpdateWazee(w.id, { name: newName });
                      }}
                      className="p-1.5 sm:p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"
                      title="Hariri"
                    >
                      <Edit2 className="h-3 sm:h-4 w-3 sm:w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteWazee(w.id)}
                      className="p-1.5 sm:p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                      title="Futa"
                    >
                      <Trash2 className="h-3 sm:h-4 w-3 sm:w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Matoleo Management */}
        <Card title="Usimamizi wa Matoleo">
          <div className="space-y-3">
            <Button 
              onClick={() => setShowAddMatoleo(true)}
              className="w-full flex items-center justify-center gap-2 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Plus className="h-4 w-4" /> Ongeza Matoleo
            </Button>

            {/* Add Matoleo Form */}
            {showAddMatoleo && (
              <form onSubmit={handleAddMatoleo} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <input
                  type="text"
                  name="member"
                  placeholder="Jina la Mwanachama"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                />
                <input
                  type="number"
                  name="amount"
                  placeholder="Kiasi cha Matoleo"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                />
                <input
                  type="date"
                  name="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                  >
                    Hifadhi
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddMatoleo(false)}
                    className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500"
                  >
                    Ghairi
                  </button>
                </div>
              </form>
            )}

            {/* Matoleo List */}
            <div className="max-h-64 overflow-y-auto">
              {matoleo.map(mat => (
                <div key={mat.id} className="p-2 bg-gray-50 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-medium text-sm">{mat.member}</p>
                    <p className="text-xs text-gray-500">TZS {mat.amount.toLocaleString()} • {mat.date}</p>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleDeleteMatoleo(mat.id)}
                      className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Members Management */}
        <Card title="Usimamizi wa Washirika">
          <div className="space-y-3">
            <Button 
              onClick={() => setShowAddMember(true)}
              className="w-full flex items-center justify-center gap-2 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" /> Ongeza Mwanachama
            </Button>

            {/* Add Member Form */}
            {showAddMember && (
              <form onSubmit={handleAddMember} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <input
                  type="text"
                  name="name"
                  placeholder="Jina Kamili"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                  >
                    Hifadhi
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddMember(false)}
                    className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500"
                  >
                    Ghairi
                  </button>
                </div>
              </form>
            )}

            {/* Members List */}
            <div className="max-h-64 overflow-y-auto">
              {members.map(member => (
                <div key={member.id} className="p-2 bg-gray-50 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-medium text-sm">{member.name}</p>
                    <p className="text-xs text-gray-500">Tangu {member.joinDate}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteMember(member.id)}
                    className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Reports Section */}
      <Card title="Ripoti za Matoleo">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200 text-left flex items-center gap-3">
            <FileText className="h-5 w-5 text-blue-600" />
            <div>
              <p className="font-medium text-sm">Ripoti ya Matoleo ya Mwezi</p>
              <p className="text-xs text-gray-600">Muhtasari kamili</p>
            </div>
          </button>
          
          <button className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg hover:from-green-100 hover:to-green-200 text-left flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-green-600" />
            <div>
              <p className="font-medium text-sm">Ripoti ya Ukuaji</p>
              <p className="text-xs text-gray-600">Kulinganisha na Mwaka wa Nyuma</p>
            </div>
          </button>
          
          <button className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg hover:from-purple-100 hover:to-purple-200 text-left flex items-center gap-3">
            <FileText className="h-5 w-5 text-purple-600" />
            <div>
              <p className="font-medium text-sm">Ripoti Kwa Kila Mwanachama</p>
              <p className="text-xs text-gray-600">Matoleo yao binafsi</p>
            </div>
          </button>
          
          <button className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg hover:from-orange-100 hover:to-orange-200 text-left flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-orange-600" />
            <div>
              <p className="font-medium text-sm">Analisi Mchanganyiko</p>
              <p className="text-xs text-gray-600">Muonekano wa kina</p>
            </div>
          </button>
        </div>
      </Card>
    </div>
  );
};

export default MchungajiDashboard;