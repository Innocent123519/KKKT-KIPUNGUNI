import React, { useState } from 'react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';

const Contributions = () => {
  const [contributions] = useState([
    { id: 1, name: 'John Doe', type: 'Jengo', amount: 200000, date: '2024-01-15' },
    { id: 2, name: 'Jane Smith', type: 'Uwakili', amount: 150000, date: '2024-01-14' },
    { id: 3, name: 'Robert Johnson', type: 'Imarisha Usharika', amount: 75000, date: '2024-01-13' }
  ]);

  const [newContribution, setNewContribution] = useState({
    name: '',
    type: 'Jengo',
    amount: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleAddContribution = (e) => {
    e.preventDefault();
    alert('Mchango umeongezwa!');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Usimamizi wa Michango</h1>
        <Button>
          + Ongeza Mchango
        </Button>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Jumla ya Mapato</h3>
          <p className="text-3xl font-bold text-green-600">TZS 45.2M</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Madeni Yanayosubiri</h3>
          <p className="text-3xl font-bold text-red-600">TZS 4.2M</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Wastani wa Mchango</h3>
          <p className="text-3xl font-bold text-blue-600">TZS 36,250</p>
        </Card>
      </div>
      
      {/* Add Contribution Form */}
      <Card title="Ongeza Mchango Mpya" className="mb-6">
        <form onSubmit={handleAddContribution}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Jina la Mshirika"
              placeholder="Weka jina la mshirika"
              value={newContribution.name}
              onChange={(e) => setNewContribution({...newContribution, name: e.target.value})}
              required
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Aina ya Mchango</label>
              <select 
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={newContribution.type}
                onChange={(e) => setNewContribution({...newContribution, type: e.target.value})}
                required
              >
                <option value="Jengo">Jengo</option>
                <option value="Uwakili">Uwakili</option>
                <option value="Imarisha Usharika">Imarisha Usharika</option>
                <option value="Sadaka">Sadaka</option>
              </select>
            </div>
            
            <Input
              label="Kiasi (TZS)"
              type="number"
              placeholder="Weka kiasi"
              value={newContribution.amount}
              onChange={(e) => setNewContribution({...newContribution, amount: e.target.value})}
              required
            />
          </div>
          
          <div className="mt-6">
            <Button type="submit" className="w-full">
              Hifadhi Mchango
            </Button>
          </div>
        </form>
      </Card>
      
      {/* Contributions List */}
      <Card title="Orodha ya Michango">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Mshirika</th>
                <th className="text-left py-3">Aina</th>
                <th className="text-left py-3">Kiasi</th>
                <th className="text-left py-3">Tarehe</th>
                <th className="text-left py-3">Vitendo</th>
              </tr>
            </thead>
            <tbody>
              {contributions.map((contribution) => (
                <tr key={contribution.id} className="border-b hover:bg-gray-50">
                  <td className="py-3">{contribution.name}</td>
                  <td className="py-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {contribution.type}
                    </span>
                  </td>
                  <td className="py-3 font-bold">TZS {contribution.amount.toLocaleString()}</td>
                  <td className="py-3">{contribution.date}</td>
                  <td className="py-3">
                    <button className="text-blue-600 hover:text-blue-800 mr-3">
                      Badilisha
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                    Futa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Contributions;