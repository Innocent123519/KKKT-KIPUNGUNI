import React, { useState, useEffect } from 'react';
import { Users, Home, PieChart, FileText, AlertCircle, TrendingUp } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';

const ElderDashboard = () => {
  const [members, setMembers] = useState([]);
  const [groups, setGroups] = useState([]);
  const [committees, setCommittees] = useState([]);
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchElderData();
  }, []);

  const fetchElderData = async () => {
    try {
      // Fetch members
      const membersRes = await fetch('/api/members');
      if (membersRes.ok) {
        const data = await membersRes.json();
        setMembers(data.data);
      }

      // Fetch groups
      const groupsRes = await fetch('/api/groups');
      if (groupsRes.ok) {
        const data = await groupsRes.json();
        setGroups(data.data);
      }

      // Fetch committees
      const committeesRes = await fetch('/api/committees');
      if (committeesRes.ok) {
        const data = await committeesRes.json();
        setCommittees(data.data);
      }

      // Fetch contributions
      const contribRes = await fetch('/api/contributions');
      if (contribRes.ok) {
        const data = await contribRes.json();
        setContributions(data.data);
      }
    } catch (error) {
      toast.error('Hitilafu ya kupakua data');
    } finally {
      setLoading(false);
    }
  };

  const activeMembers = members.filter(m => m.membershipInfo?.status === 'ACTIVE').length;
  const inactiveMembers = members.filter(m => m.membershipInfo?.status === 'INACTIVE').length;
  const totalContributions = contributions.reduce((sum, c) => sum + c.amount, 0);

  const stats = [
    { 
      icon: Users, 
      label: 'Jumla ya Washiriki', 
      value: members.length, 
      color: 'bg-blue-500' 
    },
    { 
      icon: Users, 
      label: 'Washiriki Wanayofanya Kazi', 
      value: activeMembers, 
      color: 'bg-green-500' 
    },
    { 
      icon: Home, 
      label: 'Vikundi/Kamati', 
      value: (groups.length + committees.length), 
      color: 'bg-purple-500' 
    },
    { 
      icon: PieChart, 
      label: 'Jumla ya Matoleo', 
      value: `TZS ${totalContributions.toLocaleString()}`, 
      color: 'bg-emerald-500' 
    }
  ];

  if (loading) {
    return <div className="text-center py-8">Inapakua...</div>;
  }

  return (
    <div>
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Karibu, Mzee wa Kanisa!</h1>
            <p className="opacity-90 mt-1">Paneli la Udhibiti wa Wajira wa Kanisa</p>
            <p className="text-sm opacity-75 mt-2">Tumia paneli hili kusimamia washiriki, vikundi, kamati na michango</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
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

      {/* Quick Actions */}
      <Card title="Vitendo Vya Haraka" className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <Users className="h-6 w-6 mb-2" />
            <span>Ingiza Mwanachama</span>
          </Button>
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <Home className="h-6 w-6 mb-2" />
            <span>Tengeneza Kikundi</span>
          </Button>
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <TrendingUp className="h-6 w-6 mb-2" />
            <span>Ingiza Michango</span>
          </Button>
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <FileText className="h-6 w-6 mb-2" />
            <span>Tengeneza Ripoti</span>
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Members */}
        <Card title="Wanajama Wajanja">
          {members.length > 0 ? (
            <div className="space-y-3">
              {members.slice(0, 5).map((member, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
                  <div className="flex-1">
                    <p className="font-medium">{member.personalInfo?.firstName} {member.personalInfo?.lastName}</p>
                    <p className="text-sm text-gray-500">{member.membershipInfo?.communityName}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      member.membershipInfo?.status === 'ACTIVE' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {member.membershipInfo?.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">Hamna wanajama</p>
          )}
          {members.length > 5 && (
            <Button variant="outline" className="w-full mt-4">
              Tazama Wanajama Wote
            </Button>
          )}
        </Card>

        {/* Groups & Committees Management */}
        <Card title="Vikundi na Kamati">
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-800">Vikundi</h4>
                  <p className="text-2xl font-bold text-blue-600">{groups.length}</p>
                </div>
                <Button variant="outline" className="py-2 px-3 text-sm">
                  Tafsiri
                </Button>
              </div>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-800">Kamati</h4>
                  <p className="text-2xl font-bold text-purple-600">{committees.length}</p>
                </div>
                <Button variant="outline" className="py-2 px-3 text-sm">
                  Tafsiri
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Members with Pending Status */}
      {members.some(m => m.pendingStatus?.hasPendingDebts) && (
        <Card title="⚠️ Washiriki wenye Mahitaji Yanayobaki" className="mt-6 border-l-4 border-orange-400">
          <div className="space-y-3">
            {members.filter(m => m.pendingStatus?.hasPendingDebts).slice(0, 8).map((member, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                <div>
                  <p className="font-medium">{member.personalInfo?.firstName} {member.personalInfo?.lastName}</p>
                  <p className="text-sm text-gray-600">
                    Madeni: TZS {member.pendingStatus?.pendingAmount?.toLocaleString()}
                  </p>
                </div>
                <Button variant="outline" className="text-sm py-1 px-2">
                  Jaza
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Recent Contributions */}
      <Card title="Michango Iliyoingizwa Karibuni" className="mt-6">
        {contributions.length > 0 ? (
          <div className="space-y-3">
            {contributions.slice(0, 5).map((contribution, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium capitalize">{contribution.type?.toLowerCase()}</p>
                  <p className="text-sm text-gray-500">
                    {contribution.memberId?.personalInfo?.firstName} {contribution.memberId?.personalInfo?.lastName}
                  </p>
                </div>
                <span className="font-bold text-green-600">TZS {contribution.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">Hamna michango</p>
        )}
      </Card>
    </div>
  );
};

export default ElderDashboard;
