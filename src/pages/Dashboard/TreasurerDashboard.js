import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, BarChart3, AlertCircle, PieChart } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';

const TreasurerDashboard = () => {
  const [contributions, setContributions] = useState([]);
  const [pledges, setPledges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTreasurerData();
  }, []);

  const fetchTreasurerData = async () => {
    try {
      // Fetch all contributions
      const contribRes = await fetch('/api/contributions');
      if (contribRes.ok) {
        const data = await contribRes.json();
        setContributions(data.data);
      }

      // Fetch all pledges
      const pledgesRes = await fetch('/api/pledges');
      if (pledgesRes.ok) {
        const data = await pledgesRes.json();
        setPledges(data.data);
      }
    } catch (error) {
      toast.error('Hitilafu ya kupakua data');
    } finally {
      setLoading(false);
    }
  };

  // Calculate totals
  const totalContributions = contributions.reduce((sum, c) => sum + c.amount, 0);
  const totalPledges = pledges.reduce((sum, p) => sum + p.amount, 0);
  const totalPledgesPaid = pledges.reduce((sum, p) => sum + p.amountPaid, 0);
  const totalPledgesRemaining = pledges.reduce((sum, p) => sum + p.amountRemaining, 0);

  // Breakdown by type
  const contributionsByType = {};
  contributions.forEach(c => {
    if (!contributionsByType[c.type]) {
      contributionsByType[c.type] = 0;
    }
    contributionsByType[c.type] += c.amount;
  });

  const pledgesByType = {};
  pledges.forEach(p => {
    if (!pledgesByType[p.type]) {
      pledgesByType[p.type] = { total: 0, paid: 0 };
    }
    pledgesByType[p.type].total += p.amount;
    pledgesByType[p.type].paid += p.amountPaid;
  });

  const stats = [
    { 
      icon: DollarSign, 
      label: 'Jumla ya Michango', 
      value: `TZS ${totalContributions.toLocaleString()}`, 
      color: 'bg-emerald-500' 
    },
    { 
      icon: TrendingUp, 
      label: 'Jumla ya Ahadi', 
      value: `TZS ${totalPledges.toLocaleString()}`, 
      color: 'bg-blue-500' 
    },
    { 
      icon: BarChart3, 
      label: 'Ahadi Zilizolipwa', 
      value: `TZS ${totalPledgesPaid.toLocaleString()}`, 
      color: 'bg-green-500' 
    },
    { 
      icon: AlertCircle, 
      label: 'Ahadi Yanayobaki', 
      value: `TZS ${totalPledgesRemaining.toLocaleString()}`, 
      color: 'bg-orange-500' 
    }
  ];

  if (loading) {
    return <div className="text-center py-8">Inapakua...</div>;
  }

  return (
    <div>
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Paneli ya Mhasibu</h1>
            <p className="opacity-90 mt-1">Usimamizi wa Fedha na Michango</p>
            <p className="text-sm opacity-75 mt-2">Kusimamia michango, ahadi, madeni na ripoti za fedha</p>
          </div>
        </div>
      </div>

      {/* Financial Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                  <h3 className="text-xl font-bold text-gray-800">{stat.value}</h3>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card title="Vitendo Vya Haraka" className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <DollarSign className="h-6 w-6 mb-2" />
            <span>Ingiza Michango</span>
          </Button>
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <TrendingUp className="h-6 w-6 mb-2" />
            <span>Malipo ya Ahadi</span>
          </Button>
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <BarChart3 className="h-6 w-6 mb-2" />
            <span>Ripoti za Matoleo</span>
          </Button>
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <PieChart className="h-6 w-6 mb-2" />
            <span>Ripoti za Fedha</span>
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contributions by Type */}
        <Card title="Michango Kwa Aina">
          <div className="space-y-3">
            {Object.entries(contributionsByType).map(([type, amount], index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                <div>
                  <p className="font-medium capitalize">{type.toLowerCase()}</p>
                  <p className="text-xs text-gray-500">{contributions.filter(c => c.type === type).length} michango</p>
                </div>
                <span className="font-bold text-emerald-600">TZS {amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Pledges Overview */}
        <Card title="Ahadi Kwa Aina">
          <div className="space-y-3">
            {Object.entries(pledgesByType).map(([type, data], index) => {
              const percentage = (data.paid / data.total) * 100;
              return (
                <div key={index} className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium capitalize">{type.toLowerCase()}</p>
                      <p className="text-xs text-gray-500">
                        Zilizolipwa: TZS {data.paid.toLocaleString()} / {data.total.toLocaleString()}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-blue-600">{percentage.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Recent Contributions */}
      <Card title="Michango Iliyoingizwa Karibuni" className="mt-6">
        {contributions.length > 0 ? (
          <div className="space-y-3">
            {contributions.slice(0, 10).map((contribution, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <div className="flex-1">
                  <p className="font-medium capitalize">{contribution.type.toLowerCase()}</p>
                  <p className="text-xs text-gray-500">
                    {contribution.memberId?.personalInfo?.firstName} {contribution.memberId?.personalInfo?.lastName} •
                    {new Date(contribution.paymentDate).toLocaleDateString('sw-TZ')}
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-emerald-600">TZS {contribution.amount.toLocaleString()}</span>
                  <p className="text-xs text-gray-500 capitalize">{contribution.paymentMethod.toLowerCase()}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">Hamna michango</p>
        )}
      </Card>

      {/* Incomplete Pledges Alert */}
      {pledges.filter(p => p.status !== 'COMPLETED').length > 0 && (
        <Card title="⚠️ Ahadi Zisizokamilika" className="mt-6 border-l-4 border-orange-400">
          <div className="space-y-3">
            {pledges.filter(p => p.status !== 'COMPLETED').slice(0, 5).map((pledge, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium">
                    {pledge.memberId?.personalInfo?.firstName} {pledge.memberId?.personalInfo?.lastName}
                  </p>
                  <p className="text-xs text-gray-600">
                    Yanayobaki: TZS {pledge.amountRemaining.toLocaleString()}
                  </p>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${
                  pledge.status === 'PENDING' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {pledge.status}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Financial Summary Report */}
      <Card title="Muhtasari wa Fedha ya Mwaka" className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg border-l-4 border-emerald-500">
            <h3 className="font-medium text-gray-800 mb-3">Mapokezi</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Michango:</span>
                <span className="font-bold">TZS {totalContributions.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ahadi Zilizolipwa:</span>
                <span className="font-bold">TZS {totalPledgesPaid.toLocaleString()}</span>
              </div>
              <div className="border-t pt-2 flex justify-between">
                <span className="text-gray-800 font-bold">Jumla:</span>
                <span className="font-bold text-emerald-600">TZS {(totalContributions + totalPledgesPaid).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border-l-4 border-blue-500">
            <h3 className="font-medium text-gray-800 mb-3">Matakwimu</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Ahadi Iliyolinganiwa:</span>
                <span className="font-bold">TZS {totalPledges.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ahadi Yanayobaki:</span>
                <span className="font-bold">TZS {totalPledgesRemaining.toLocaleString()}</span>
              </div>
              <div className="border-t pt-2 flex justify-between">
                <span className="text-gray-800 font-bold">% Kupokea:</span>
                <span className="font-bold text-blue-600">
                  {((totalPledgesPaid / totalPledges) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default TreasurerDashboard;
