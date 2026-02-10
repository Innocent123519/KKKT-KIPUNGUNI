import React, { useState } from 'react';
import { Search, UserPlus, Filter, Download } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';

const MembersList = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const members = [
    { id: 1, name: 'John Doe', phone: '+255 712 345 678', category: 'Vijana', status: 'Aktivu', joinDate: '2023-01-15' },
    { id: 2, name: 'Jane Smith', phone: '+255 767 890 123', category: 'Wamama', status: 'Aktivu', joinDate: '2022-03-20' },
    { id: 3, name: 'Robert Johnson', phone: '+255 713 456 789', category: 'Vijana', status: 'Si Aktivu', joinDate: '2024-02-10' },
    { id: 4, name: 'Mary Williams', phone: '+255 714 567 890', category: 'Wamama', status: 'Aktivu', joinDate: '2021-11-05' },
    { id: 5, name: 'Michael Brown', phone: '+255 715 678 901', category: 'Wazee', status: 'Aktivu', joinDate: '2020-07-30' }
  ];

  const categories = ['all', 'Vijana', 'Wamama', 'Wazee', 'Wanaume'];

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase()) || 
                         member.phone.includes(search);
    const matchesCategory = selectedCategory === 'all' || member.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Orodha ya Washirika</h1>
          <p className="text-gray-600">Simamia washirika wote wa kanisa</p>
        </div>
        <div className="flex space-x-3 mt-4 md:mt-0">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Pakua
          </Button>
          <Button>
            <UserPlus className="h-4 w-4 mr-2" />
            Ongeza Mshirika
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <p className="text-sm text-gray-600">Washirika Wote</p>
          <p className="text-2xl font-bold text-church-blue">1,248</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600">Wanaume</p>
          <p className="text-2xl font-bold text-blue-600">624</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600">Wanawake</p>
          <p className="text-2xl font-bold text-pink-600">624</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600">Washirika Aktivu</p>
          <p className="text-2xl font-bold text-green-600">1,042</p>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Tafuta kwa jina au nambari ya simu..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-church-blue"
              />
            </div>
          </div>
          <div className="flex space-x-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'Kategoria Zote' : cat}
                </option>
              ))}
            </select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtra
            </Button>
          </div>
        </div>
      </Card>

      {/* Members Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jina</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Simu</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumuiya</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tarehe ya Kujiunga</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vitendo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMembers.map((member) => (
                <tr key={member.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-church-blue flex items-center justify-center text-white font-semibold mr-3">
                        {member.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-900">{member.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {member.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                      {member.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {member.joinDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      member.status === 'Aktivu' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-church-blue hover:text-blue-700 mr-3">
                      Angalia
                    </button>
                    <button className="text-green-600 hover:text-green-700">
                    Badilisha
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredMembers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Hakuna washirika walio patikana</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default MembersList;