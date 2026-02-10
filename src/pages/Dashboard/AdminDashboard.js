import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Settings, Users, DollarSign, FileText, BarChart3, Trash2, Plus } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [members, setMembers] = useState([]);
  
  const [finance, setFinance] = useState([]);

  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddFinance, setShowAddFinance] = useState(false);

  // CRUD Operations for Members
  const handleDeleteMember = (id) => {
    setMembers(members.filter(m => m.id !== id));
    toast.success('Mwanachama wamefutwa');
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newMember = {
      id: Date.now(),
      name: formData.get('name'),
      email: formData.get('email'),
      joinDate: new Date().toISOString().split('T')[0],
      status: 'Active'
    };
    setMembers([...members, newMember]);
    setShowAddMember(false);
    toast.success('Mwanachama ameongezwa');
    e.target.reset();
  };

  // CRUD Operations for Finance
  const handleDeleteFinance = (id) => {
    setFinance(finance.filter(f => f.id !== id));
    toast.success('Ingizo la fedha limeondolewa');
  };

  const handleAddFinance = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newFinance = {
      id: Date.now(),
      type: formData.get('type'),
      amount: parseFloat(formData.get('amount')),
      date: formData.get('date'),
      member: formData.get('member')
    };
    setFinance([...finance, newFinance]);
    setShowAddFinance(false);
    toast.success('Ingizo la fedha limeongezwa');
    e.target.reset();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard ya Administrator</h1>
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
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Watumiaji Wote</h3>
          <p className="text-3xl font-bold text-blue-600">{members.length}</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Watumiaji Aktivu</h3>
          <p className="text-3xl font-bold text-green-600">{members.filter(m => m.status === 'Active').length}</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Jumla ya Fedha</h3>
          <p className="text-3xl font-bold text-purple-600">TZS {finance.reduce((sum, f) => sum + f.amount, 0).toLocaleString()}</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Ingizo za Fedha</h3>
          <p className="text-3xl font-bold text-yellow-600">{finance.length}</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Members Management */}
        <Card title="Usimamizi wa Watumiaji">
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
                <input
                  type="email"
                  name="email"
                  placeholder="Barua Pepe"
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
                    <p className="text-xs text-gray-500">{member.email}</p>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleDeleteMember(member.id)}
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

        {/* Finance Management */}
        <Card title="Usimamizi wa Fedha">
          <div className="space-y-3">
            <Button 
              onClick={() => setShowAddFinance(true)}
              className="w-full flex items-center justify-center gap-2 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Plus className="h-4 w-4" /> Ongeza Ingizo la Fedha
            </Button>

            {/* Add Finance Form */}
            {showAddFinance && (
              <form onSubmit={handleAddFinance} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <select
                  name="type"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                >
                  <option value="">Chagua Aina</option>
                  <option value="Matoleo">Matoleo</option>
                  <option value="Ahadi">Ahadi</option>
                  <option value="Nyingine">Nyingine</option>
                </select>
                <input
                  type="number"
                  name="amount"
                  placeholder="Kiasi"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                />
                <input
                  type="date"
                  name="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                />
                <input
                  type="text"
                  name="member"
                  placeholder="Jina la Mwanachama"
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
                    onClick={() => setShowAddFinance(false)}
                    className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500"
                  >
                    Ghairi
                  </button>
                </div>
              </form>
            )}

            {/* Finance List */}
            <div className="max-h-64 overflow-y-auto">
              {finance.map(fin => (
                <div key={fin.id} className="p-2 bg-gray-50 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-medium text-sm">{fin.type} - TZS {fin.amount.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">{fin.member} • {fin.date}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteFinance(fin.id)}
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

      {/* System Settings and Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Settings */}
        <Card title="Mipangilio ya Mfumo">
          <div className="space-y-3">
            <Link
              to="/settings"
              className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 flex items-center gap-2"
            >
              <Settings className="h-4 w-4 text-blue-600" />
              <span>Usanidi wa Mfumo</span>
            </Link>
            <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 flex items-center gap-2">
              <Users className="h-4 w-4 text-purple-600" />
              <span>Usimamizi wa Watumiaji</span>
            </button>
            <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-green-600" />
              <span>Onyesho la Kituo</span>
            </button>
            <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 flex items-center gap-2">
              <FileText className="h-4 w-4 text-orange-600" />
              <span>Andaa Nyaraka</span>
            </button>
          </div>
        </Card>

        {/* Reports Section */}
        <Card title="Ripoti za Matoleo (Maadhimisho ya Fedha)">
          <div className="space-y-3">
            <button className="w-full text-left p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200 flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <div>
                <p className="font-medium text-sm">Ripoti ya Matoleo ya Mwezi</p>
                <p className="text-xs text-gray-600">Muhtasari wa maadhimisho</p>
              </div>
            </button>
            <button className="w-full text-left p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg hover:from-green-100 hover:to-green-200 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-green-600" />
              <div>
                <p className="font-medium text-sm">Ripoti ya Ukuaji</p>
                <p className="text-xs text-gray-600">Mwaka wa nyuma kulinganisha</p>
              </div>
            </button>
            <button className="w-full text-left p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg hover:from-purple-100 hover:to-purple-200 flex items-center gap-2">
              <FileText className="h-4 w-4 text-purple-600" />
              <div>
                <p className="font-medium text-sm">Ripoti Kamili</p>
                <p className="text-xs text-gray-600">Matoleo na Ahadi</p>
              </div>
            </button>
            <button className="w-full text-left p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg hover:from-orange-100 hover:to-orange-200 flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-orange-600" />
              <div>
                <p className="font-medium text-sm">Kauli ya Matoleo</p>
                <p className="text-xs text-gray-600">Kila Mwanachama</p>
              </div>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;