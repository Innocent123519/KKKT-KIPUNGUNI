import React, { useState, useEffect } from 'react';
import { Users, TrendingUp, PieChart, BarChart3, AlertCircle, Church } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';

const PastorDashboard = () => {
  const [members, setMembers] = useState([]);
  const [elders, setElders] = useState([]);
  const [contributions, setContributions] = useState([]);
  const [pledges, setPledges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPastorData();
  }, []);

  const fetchPastorData = async () => {
    try {
      const membersRes = await fetch('/api/members');
      if (membersRes.ok) {
        const data = await membersRes.json();
        setMembers(data.data);
      }

      const contribRes = await fetch('/api/contributions');
      if (contribRes.ok) {
        const data = await contribRes.json();
        setContributions(data.data);
      }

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

  const activeMembers = members.filter(m => m.membershipInfo?.status === 'ACTIVE').length;
  const inactiveMembers = members.filter(m => m.membershipInfo?.status === 'INACTIVE').length;
  const deceasedMembers = members.filter(m => m.membershipInfo?.status === 'DECEASED').length;
  const totalContributions = contributions.reduce((sum, c) => sum + c.amount, 0);
  const totalPledges = pledges.reduce((sum, p) => sum + p.amount, 0);

  const stats = [
    { 
      icon: Users, 
      label: 'Jumla ya Washiriki', 
      value: members.length, 
      color: 'bg-blue-500' 
    },
    { 
      icon: Users, 
      label: 'Washiriki Wanayofanya', 
      value: activeMembers, 
      color: 'bg-green-500' 
    },
    { 
      icon: TrendingUp, 
      label: 'Wajanja wa Karibuni', 
      value: inactiveMembers, 
      color: 'bg-orange-500' 
    },
    { 
      icon: AlertCircle, 
      label: 'Waliofariki', 
      value: deceasedMembers, 
      color: 'bg-red-500' 
    }
  ];

  if (loading) {
    return <div className="text-center py-8">Inapakua...</div>;
  }

  return (
    <div>
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Ofisi ya Mchungaji</h1>
            <p className="opacity-90 mt-1">Paneli la Udhibiti wa Jamii za Kanisa</p>
            <p className="text-sm opacity-75 mt-2">Kufuatilia uongozi, wanajama na kazi ya kanisa</p>
          </div>
          <Church className="h-12 w-12 opacity-50" />
        </div>
      </div>

      {/* Member Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Financial Summary */}
      <Card title="Muhtasari wa Fedha" className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
            <p className="text-sm text-gray-600">Jumla ya Michango</p>
            <p className="text-3xl font-bold text-green-600 mt-1">TZS {totalContributions.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-2">{contributions.length} michango iliyoingizwa</p>
          </div>
          
          <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
            <p className="text-sm text-gray-600">Jumla ya Ahadi</p>
            <p className="text-3xl font-bold text-purple-600 mt-1">TZS {totalPledges.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-2">{pledges.length} ahadi iliyoingizwa</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Member Overview by Status */}
        <Card title="Muhtasari wa Wanajama">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded">
              <div>
                <p className="font-medium">Wanayofanya Kazi</p>
                <p className="text-sm text-gray-600">{activeMembers} washiriki</p>
              </div>
              <span className="text-2xl font-bold text-green-600">{((activeMembers/members.length)*100).toFixed(0)}%</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-orange-50 rounded">
              <div>
                <p className="font-medium">Simu Wanayofanya</p>
                <p className="text-sm text-gray-600">{inactiveMembers} washiriki</p>
              </div>
              <span className="text-2xl font-bold text-orange-600">{((inactiveMembers/members.length)*100).toFixed(0)}%</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-red-50 rounded">
              <div>
                <p className="font-medium">Waliofariki</p>
                <p className="text-sm text-gray-600">{deceasedMembers} washiriki</p>
              </div>
              <span className="text-2xl font-bold text-red-600">{((deceasedMembers/members.length)*100).toFixed(0)}%</span>
            </div>
          </div>
        </Card>

        {/* Leadership Activities */}
        <Card title="Shughuli za Uongozi">
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              📊 Tazama Ripoti za Ujumla
            </Button>
            <Button variant="outline" className="w-full justify-start">
              👥 Kufuatilia Uongozi
            </Button>
            <Button variant="outline" className="w-full justify-start">
              📈 Tahlili ya Mwenendo
            </Button>
            <Button variant="outline" className="w-full justify-start">
              🔧 Badilisha Hadhi ya Mwanachama
            </Button>
          </div>
        </Card>
      </div>

      {/* Spiritual Status Overview */}
      <Card title="Muhtasari wa Hali ya Kiroho" className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg text-center">
            <p className="text-sm text-gray-600 mb-2">Waliobatizwa</p>
            <p className="text-3xl font-bold text-blue-600">
              {members.filter(m => m.spiritualStatus?.isBaptized).length}
            </p>
          </div>
          
          <div className="p-4 bg-purple-50 rounded-lg text-center">
            <p className="text-sm text-gray-600 mb-2">Wamekubali Kipaimara</p>
            <p className="text-3xl font-bold text-purple-600">
              {members.filter(m => m.spiritualStatus?.isConfirmed).length}
            </p>
          </div>
          
          <div className="p-4 bg-pink-50 rounded-lg text-center">
            <p className="text-sm text-gray-600 mb-2">Familia Zote</p>
            <p className="text-3xl font-bold text-pink-600">
              {members.filter(m => m.familyInfo?.maritalStatus === 'MARRIED').length}
            </p>
          </div>
        </div>
      </Card>

      {/* Recent Member Activities */}
      <Card title="Wanajama Wajanja wa Karibuni" className="mt-6">
        {members.length > 0 ? (
          <div className="space-y-3">
            {members.slice(0, 8).map((member, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <div className="flex-1">
                  <p className="font-medium">{member.personalInfo?.firstName} {member.personalInfo?.lastName}</p>
                  <p className="text-xs text-gray-500">
                    {member.membershipInfo?.communityName} • {member.membershipInfo?.status}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="text-xs py-1 px-2">
                    Tazama
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">Hamna wanajama</p>
        )}
      </Card>
    </div>
  );
};

export default PastorDashboard;
