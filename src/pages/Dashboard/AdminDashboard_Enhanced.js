import React, { useState, useEffect } from 'react';
import { Settings, Users, Lock, Activity, AlertTriangle, Database, Shield, HardDrive } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    systemHealth: 100
  });
  const [systemLogs, setSystemLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
    // Simulate real-time system monitoring
    const interval = setInterval(fetchAdminData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchAdminData = async () => {
    try {
      // Fetch users
      const usersRes = await fetch('/api/users');
      if (usersRes.ok) {
        const data = await usersRes.json();
        const users = data.data || [];
        setStats(prev => ({
          ...prev,
          totalUsers: users.length,
          activeUsers: users.filter(u => u.status === 'ACTIVE').length,
          inactiveUsers: users.filter(u => u.status === 'INACTIVE').length
        }));
      }
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const systemStats = [
    { 
      icon: Users, 
      label: 'Jumla ya Watumiaji', 
      value: stats.totalUsers, 
      color: 'bg-blue-500',
      subtext: `${stats.activeUsers} anayofanya kazi`
    },
    { 
      icon: Shield, 
      label: 'Hadhi ya Usalama', 
      value: 'Juu', 
      color: 'bg-green-500',
      subtext: 'Mifumo yote inapigiwa hatua'
    },
    { 
      icon: HardDrive, 
      label: 'Matumizi ya Kumbukumbu', 
      value: '45%', 
      color: 'bg-orange-500',
      subtext: 'Nafasi iliyobaki: 550 GB'
    },
    { 
      icon: Activity, 
      label: 'Hadhi ya Mfumo', 
      value: 'Online', 
      color: 'bg-emerald-500',
      subtext: 'Uptime: 99.99%'
    }
  ];

  if (loading) {
    return <div className="text-center py-8">Inapakua...</div>;
  }

  return (
    <div>
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-slate-700 to-slate-900 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Paneli ya Usimamizi (Admin)</h1>
            <p className="opacity-90 mt-1">Udhibiti wa Mfumo na Usalama wa Data</p>
            <p className="text-sm opacity-75 mt-2">Simamia mafumo, watumiaji, usalama na matengano ya kiufundi</p>
          </div>
          <Settings className="h-12 w-12 opacity-50" />
        </div>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {systemStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                  <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Admin Quick Actions */}
      <Card title="Vitendo Kuu" className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <Users className="h-6 w-6 mb-2" />
            <span>Simamia Watumiaji</span>
          </Button>
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <Lock className="h-6 w-6 mb-2" />
            <span>Usalama wa Mfumo</span>
          </Button>
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <Database className="h-6 w-6 mb-2" />
            <span>Usimamizi wa DB</span>
          </Button>
          <Button variant="outline" className="w-full justify-center flex-col p-4 h-auto">
            <Activity className="h-6 w-6 mb-2" />
            <span>Kumbuka Mfumo</span>
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Management */}
        <Card title="Usimamizi wa Watumiaji">
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-800">Watumiaji Wote</h4>
                  <p className="text-2xl font-bold text-blue-600 mt-1">{stats.totalUsers}</p>
                </div>
                <Button variant="outline" className="py-2 px-3 text-sm">
                  Simamia
                </Button>
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-800">Watumiaji Wanayofanya</h4>
                  <p className="text-2xl font-bold text-green-600 mt-1">{stats.activeUsers}</p>
                </div>
                <Button variant="outline" className="py-2 px-3 text-sm">
                  Tazama
                </Button>
              </div>
            </div>

            <div className="p-4 bg-orange-50 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-800">Watumiaji Simu</h4>
                  <p className="text-2xl font-bold text-orange-600 mt-1">{stats.inactiveUsers}</p>
                </div>
                <Button variant="outline" className="py-2 px-3 text-sm">
                  Komeza
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t">
            <Button variant="outline" className="w-full">
              + Ongeza Mtumiaji Mpya
            </Button>
          </div>
        </Card>

        {/* System Configuration */}
        <Card title="Mipangilio ya Mfumo">
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Settings className="h-4 w-4 mr-2" />
              Mipangilio ya Jumla ya Mfumo
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Shield className="h-4 w-4 mr-2" />
              Mipangilio ya Usalama
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Database className="h-4 w-4 mr-2" />
              Mipangilio ya Hifadhidata
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Activity className="h-4 w-4 mr-2" />
              Kumbuka na Kumbali
            </Button>
          </div>
        </Card>
      </div>

      {/* System Logs */}
      <Card title="Kumbuka ya Mfumo wa Karibuni" className="mt-6">
        <div className="space-y-2">
          {[
            { time: 'Leo 14:30', action: 'Watumiaji 3 walidafiti', type: 'info' },
            { time: 'Leo 13:45', action: 'Basi limejeruhiwa - Hujanokuja malipo', type: 'warning' },
            { time: 'Leo 12:20', action: 'Mtumiaji admin alilogin', type: 'info' },
            { time: 'Leo 11:15', action: 'Data ilisanifisha kwa mafaniko', type: 'success' },
            { time: 'Leo 10:00', action: 'Mfumo ulianza', type: 'success' }
          ].map((log, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-sm">{log.action}</p>
                <p className="text-xs text-gray-500">{log.time}</p>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${
                log.type === 'success' ? 'bg-green-100 text-green-800' :
                log.type === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {log.type === 'success' ? '✓' : log.type === 'warning' ? '⚠️' : 'ℹ️'}
              </span>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4">
          Tazama Kumbuka Kamili
        </Button>
      </Card>

      {/* Security Status */}
      <Card title="Hadhi ya Usalama" className="mt-6 border-l-4 border-green-500">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Siri za Mfumo</h4>
              <span className="text-green-600 font-bold">✓ Juu</span>
            </div>
            <p className="text-xs text-gray-600 mt-2">Mifumo yote inapigiwa hatua na siri</p>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Uhalisi wa Data</h4>
              <span className="text-green-600 font-bold">✓ Juu</span>
            </div>
            <p className="text-xs text-gray-600 mt-2">Data yote ilisanifika na ilihifadhiwa</p>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Siri ya Watumiaji</h4>
              <span className="text-green-600 font-bold">✓ Juu</span>
            </div>
            <p className="text-xs text-gray-600 mt-2">Nenosiri zote ziko siri</p>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Uptime wa Mfumo</h4>
              <span className="text-green-600 font-bold">99.99%</span>
            </div>
            <p className="text-xs text-gray-600 mt-2">Mfumo umefanya kazi au karibu kila wakati</p>
          </div>
        </div>
      </Card>

      {/* Backup & Maintenance */}
      <Card title="Huduma ya Kiufundi & Usanifaji" className="mt-6">
        <div className="space-y-4">
          <div className="p-4 bg-purple-50 rounded-lg flex items-center justify-between">
            <div>
              <h4 className="font-medium">Usanifaji wa Karibuni</h4>
              <p className="text-sm text-gray-600">Lini kuendeana: Jumatano 02:00</p>
            </div>
            <Button variant="outline" className="text-sm py-1 px-3">
              Ubadile
            </Button>
          </div>

          <div className="p-4 bg-indigo-50 rounded-lg flex items-center justify-between">
            <div>
              <h4 className="font-medium">Kumbuka la Karibuni</h4>
              <p className="text-sm text-gray-600">Tarehe: 28 Januari, 2026 • 03:00</p>
            </div>
            <Button variant="outline" className="text-sm py-1 px-3">
              Badilisha
            </Button>
          </div>

          <div className="p-4 bg-pink-50 rounded-lg flex items-center justify-between">
            <div>
              <h4 className="font-medium">Huduma ya Kiufnji</h4>
              <p className="text-sm text-gray-600">Simu: +255 787 654 321 • Email: support@church.tz</p>
            </div>
            <Button variant="outline" className="text-sm py-1 px-3">
              Wasiliana
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AdminDashboard;
