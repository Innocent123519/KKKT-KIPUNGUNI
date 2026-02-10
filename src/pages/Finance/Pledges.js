import React, { useState } from 'react';
import { Search, Filter, Download, Plus, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';

const Pledges = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  
  const pledges = [
    {
      id: 1,
      name: 'John Doe',
      type: 'Jengo',
      pledgedAmount: 500000,
      paidAmount: 200000,
      balance: 300000,
      deadline: '2024-03-31',
      status: 'in-progress',
      progress: 40
    },
    {
      id: 2,
      name: 'Jane Smith',
      type: 'Uwakili',
      pledgedAmount: 300000,
      paidAmount: 300000,
      balance: 0,
      deadline: '2024-12-31',
      status: 'completed',
      progress: 100
    },
    {
      id: 3,
      name: 'Robert Johnson',
      type: 'Imarisha Usharika',
      pledgedAmount: 200000,
      paidAmount: 50000,
      balance: 150000,
      deadline: '2024-02-28',
      status: 'at-risk',
      progress: 25
    },
    {
      id: 4,
      name: 'Mary Williams',
      type: 'Jengo',
      pledgedAmount: 400000,
      paidAmount: 100000,
      balance: 300000,
      deadline: '2024-04-15',
      status: 'in-progress',
      progress: 25
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'at-risk': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'in-progress': return <Clock className="h-4 w-4" />;
      case 'at-risk': return <AlertCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'completed': return 'Imekamilika';
      case 'in-progress': return 'Inaendelea';
      case 'at-risk': return 'Hatari';
      default: return 'Haijulikani';
    }
  };

  const filteredPledges = pledges.filter(pledge => {
    const matchesSearch = pledge.name.toLowerCase().includes(search.toLowerCase()) ||
                         pledge.type.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || pledge.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Usimamizi wa Ahadi</h1>
          <p className="text-gray-600">Fuatilia ahadi zote za washirika</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Pakua Ripoti
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Ongeza Ahadi
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <p className="text-sm text-gray-600">Jumla ya Ahadi</p>
          <p className="text-2xl font-bold text-blue-600">TZS 1.4M</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600">Ahadi Zilizolipwa</p>
          <p className="text-2xl font-bold text-green-600">TZS 650K</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600">Madeni Yanayosubiri</p>
          <p className="text-2xl font-bold text-red-600">TZS 750K</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600">Wastani wa Utekelezaji</p>
          <p className="text-2xl font-bold text-purple-600">62%</p>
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
                placeholder="Tafuta kwa jina la mshirika au aina ya ahadi..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="flex space-x-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="all">Status Zote</option>
              <option value="completed">Zilizokamilika</option>
              <option value="in-progress">Zinaendelea</option>
              <option value="at-risk">Hatari</option>
            </select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtra
            </Button>
          </div>
        </div>
      </Card>

      {/* Pledges Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Mshirika</th>
                <th className="text-left py-3 px-4">Aina ya Ahadi</th>
                <th className="text-left py-3 px-4">Kiasi</th>
                <th className="text-left py-3 px-4">Maendeleo</th>
                <th className="text-left py-3 px-4">Tarehe ya Mwisho</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Vitendo</th>
              </tr>
            </thead>
            <tbody>
              {filteredPledges.map((pledge) => (
                <tr key={pledge.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="font-medium">{pledge.name}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {pledge.type}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Zilizolipwa:</span>
                        <span className="font-bold text-green-600">
                          TZS {pledge.paidAmount.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Baki:</span>
                        <span className="font-bold text-red-600">
                          TZS {pledge.balance.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          pledge.progress >= 100 ? 'bg-green-500' :
                          pledge.progress >= 50 ? 'bg-blue-500' :
                          'bg-yellow-500'
                        }`}
                        style={{ width: `${pledge.progress}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-600 mt-1 text-center">
                      {pledge.progress}%
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-gray-700">{pledge.deadline}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${getStatusColor(pledge.status)}`}>
                        {getStatusIcon(pledge.status)}
                        <span className="ml-1">{getStatusText(pledge.status)}</span>
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm">
                        Rekodi Malipo
                      </button>
                      <button className="text-green-600 hover:text-green-800 text-sm">
                        Badilisha
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPledges.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Hakuna ahadi zilizopatikana</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Pledges;