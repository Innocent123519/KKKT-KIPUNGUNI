import React, { useState, useEffect } from 'react';
import { Wallet, Calendar, Users, TrendingUp, AlertCircle, Heart, BookOpen, Phone, Mail } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';

const MsharikaDashboard = () => {
  const [member, setMember] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [pledges, setPledges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMemberData();
  }, []);

  const fetchMemberData = async () => {
    try {
      const userId = JSON.parse(localStorage.getItem('church_user'))?.id;
      // Fetch member dashboard data
      const response = await fetch(`/api/members/${userId}/dashboard`);
      if (response.ok) {
        const data = await response.json();
        setMember(data.data.member);
        setContributions(data.data.contributions.recentContributions);
        setPledges(data.data.pledges.pending);
      }
    } catch (error) {
      toast.error('Hitilafu ya kupakua data');
    } finally {
      setLoading(false);
    }
  };

  const user = JSON.parse(localStorage.getItem('church_user')) || {};

  const stats = [
    { 
      icon: Wallet, 
      label: 'Jumla ya Michango', 
      value: `TZS ${member?.contributions?.totalContributed?.toLocaleString() || 0}`, 
      color: 'bg-blue-500' 
    },
    { 
      icon: TrendingUp, 
      label: 'Jumla ya Ahadi', 
      value: `TZS ${member?.pledges?.totalPledged?.toLocaleString() || 0}`, 
      color: 'bg-purple-500' 
    },
    { 
      icon: AlertCircle, 
      label: 'Madeni Yanayobaki', 
      value: `TZS ${member?.debts?.totalPendingDebt?.toLocaleString() || 0}`, 
      color: member?.debts?.totalPendingDebt > 0 ? 'bg-red-500' : 'bg-green-500' 
    },
    { 
      icon: Users, 
      label: 'Vikundi/Kamati', 
      value: `${(member?.groups?.length || 0) + (member?.committees?.length || 0)}`, 
      color: 'bg-emerald-500' 
    }
  ];

  if (loading) {
    return <div className="text-center py-8">Inapakua...</div>;
  }

  return (
    <div>
      {/* Welcome Section with Profile */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            {member?.profileImage ? (
              <img 
                src={member.profileImage} 
                alt={member.firstName}
                className="w-16 h-16 rounded-full border-4 border-white"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-2xl">👤</span>
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold">{member?.firstName} {member?.lastName}</h1>
              <p className="opacity-90 mt-1">{member?.communityName} • Mwanachama tangu {new Date(member?.registrationDate).getFullYear()}</p>
              <div className="flex items-center gap-2 mt-2">
                <Phone className="h-4 w-4" />
                <span className="text-sm">{member?.phone}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Mail className="h-4 w-4" />
                <span className="text-sm">{member?.email}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex gap-2 flex-wrap justify-end">
              {member?.spiritualStatus?.isBaptized && (
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <Heart className="h-4 w-4" /> Imebatizwa
                </span>
              )}
              {member?.spiritualStatus?.isConfirmed && (
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <BookOpen className="h-4 w-4" /> Imekubali Kipaimara
                </span>
              )}
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                {member?.maritalStatus === 'MARRIED' ? '💍 Nimeoa' : member?.maritalStatus === 'SINGLE' ? '👤 Simba' : member?.maritalStatus}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Status Alert */}
      {(member?.debts?.hasPendingDebts || member?.pledges?.pendingCount > 0) && (
        <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
          <div className="flex items-start">
            <AlertCircle className="h-6 w-6 text-yellow-400 mr-3 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-yellow-800">Kuna Mahitaji Yanayobaki</h3>
              <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                {member?.debts?.totalPendingDebt > 0 && (
                  <li>• Madeni yanayobaki: TZS {member.debts.totalPendingDebt.toLocaleString()}</li>
                )}
                {member?.pledges?.pendingCount > 0 && (
                  <li>• Ahadi {member.pledges.pendingCount} zisizokamilika</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Stats Grid */}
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
          <Button variant="outline" className="w-full justify-center">
            ✏️ Sasisha Profaili
          </Button>
          <Button variant="outline" className="w-full justify-center">
            🤝 Ahadi Mpya
          </Button>
          <Button variant="outline" className="w-full justify-center">
            👥 Jiandikishe Kikundi
          </Button>
          <Button variant="outline" className="w-full justify-center">
            📜 Historia ya Michango
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Contributions */}
        <Card title="Michango Yangu Iliyokamilika">
          {contributions.length > 0 ? (
            <div className="space-y-3">
              {contributions.map((contribution, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium capitalize">{contribution.type.toLowerCase()}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(contribution.paymentDate).toLocaleDateString('sw-TZ')}
                    </p>
                  </div>
                  <span className="font-bold text-green-600">TZS {contribution.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">Hamna michango inayoonekana</p>
          )}
        </Card>

        {/* Pending Pledges */}
        <Card title="Ahadi Zisizokamilika">
          {pledges.length > 0 ? (
            <div className="space-y-3">
              {pledges.map((pledge, index) => (
                <div key={index} className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium capitalize">{pledge.type.toLowerCase()}</p>
                      <p className="text-sm text-gray-500">
                        Sehemu: {pledge.amountPaid.toLocaleString()} / {pledge.amount.toLocaleString()}
                      </p>
                    </div>
                    <span className="text-sm bg-orange-100 text-orange-800 px-2 py-1 rounded">
                      {pledge.status}
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-gray-300 rounded-full h-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full transition-all"
                      style={{ width: `${(pledge.amountPaid / pledge.amount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">Hamna ahadi zisizokamilika</p>
          )}
        </Card>
      </div>
    </div>
  );
};

export default MsharikaDashboard;
