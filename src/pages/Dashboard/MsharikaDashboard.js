import React from 'react';
import { Wallet, Calendar, Users, TrendingUp } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';

const MsharikaDashboard = () => {
  const stats = [
    { icon: Wallet, label: 'Ahadi Zako', value: 'TZS 450,000', color: 'bg-blue-500' },
    { icon: TrendingUp, label: 'Madeni', value: 'TZS 120,000', color: 'bg-red-500' },
    { icon: Calendar, label: 'Matukio Unayoshiriki', value: '4', color: 'bg-green-500' },
    { icon: Users, label: 'Vikundi', value: '3', color: 'bg-purple-500' }
  ];

  return (
    <div>
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-church-blue to-church-purple rounded-2xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold">Karibu, John Doe!</h1>
        <p className="opacity-90 mt-1">Jumuiya ya Vijana • Mshiriki tangu 2019</p>
        <div className="flex items-center mt-4 space-x-3">
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">☦️ Imebatizwa</span>
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">💍 Nimeoa</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-500">{stat.label}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card title="Vitendo Vya Haraka">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="w-full justify-start">
            📝 Sasisha Profaili
          </Button>
          <Button variant="outline" className="w-full justify-start">
            💰 Toa Ahadi Mpya
          </Button>
          <Button variant="outline" className="w-full justify-start">
            📅 Jisajili Tukio
          </Button>
          <Button variant="outline" className="w-full justify-start">
            👥 Jiandikishe Kikundi
          </Button>
        </div>
      </Card>

      {/* Recent Activities */}
      <Card title="Shughuli Za Hivi Karibuni" className="mt-6">
        <div className="space-y-4">
          {[
            { text: 'Ulitoa ahadi ya jengo', amount: 'TZS 200,000', time: '2 dakika zilizopita' },
            { text: 'Umejiandikisha kwenye kikundi cha vijana', time: '1 saa iliyopita' },
            { text: 'Ulilipa madeni yako', amount: 'TZS 75,000', time: '3 saa zilizopita' }
          ].map((activity, index) => (
            <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{activity.text}</p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
              {activity.amount && (
                <span className="font-bold text-green-600">{activity.amount}</span>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default MsharikaDashboard;