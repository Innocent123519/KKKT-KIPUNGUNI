import React, { useState } from 'react';
import { Plus, Users, Heart, Calendar, TrendingUp, Edit2, Trash2 } from 'lucide-react';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';

const MsharikaaDashboard = () => {
  const [members] = useState([]);
  const [events] = useState([]);
  const [contributions] = useState([]);
  const [showNewMember, setShowNewMember] = useState(false);

  return (
    <DashboardLayout title="Dashboard ya Msharika" role="msharika">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-8 text-white mb-8">
        <h2 className="text-3xl font-bold mb-2">Karibu na Dashboard yako</h2>
        <p className="text-blue-100">Hadimu maadhimisho na waanachama kwa urahisi na ufanisi</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Wanajamii</p>
              <p className="text-4xl font-bold text-gray-800 mt-2">{members.length}</p>
              <p className="text-xs text-gray-400 mt-1">Jumla ya washiriki</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-white hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Mipango</p>
              <p className="text-4xl font-bold text-gray-800 mt-2">{events.length}</p>
              <p className="text-xs text-gray-400 mt-1">Mipango inayojitokeza</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-white hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Michango</p>
              <p className="text-4xl font-bold text-gray-800 mt-2">{contributions.length}</p>
              <p className="text-xs text-gray-400 mt-1">Jumla ya michango</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Heart className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-white hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Maamuzi</p>
              <p className="text-4xl font-bold text-gray-800 mt-2">0</p>
              <p className="text-xs text-gray-400 mt-1">Kazi inayotekelezwa</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Members Section */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Wanajamii Wako</h3>
                <p className="text-sm text-gray-500 mt-1">Hadimu na shugulik wanajamii</p>
              </div>
              <Button 
                onClick={() => setShowNewMember(!showNewMember)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                Mwanajamii Mpya
              </Button>
            </div>

            {showNewMember && (
              <div className="bg-blue-50 p-6 rounded-lg mb-6 border border-blue-200">
                <h4 className="font-semibold text-gray-800 mb-4">Ongeza Mwanajamii Mpya</h4>
                <div className="space-y-4">
                  <input type="text" placeholder="Jina Kamili" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" />
                  <input type="email" placeholder="Barua Pepe" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" />
                  <input type="tel" placeholder="Nambari ya Simu" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" />
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700">Hifadhi</Button>
                    <Button variant="outline" className="flex-1" onClick={() => setShowNewMember(false)}>Ghairi</Button>
                  </div>
                </div>
              </div>
            )}

            {members.length === 0 ? (
              <div className="text-center py-16">
                <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Hakuna wanajamii wa kuonyesha</p>
                <p className="text-sm text-gray-400 mt-1">Anza kwa kuongeza mwanajamii mpya</p>
              </div>
            ) : (
              <div className="space-y-3">
                {members.map((member, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition">
                    <div>
                      <p className="font-medium text-gray-800">{member.name}</p>
                      <p className="text-sm text-gray-500">{member.phone}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:bg-white rounded"><Edit2 className="h-4 w-4" /></button>
                      <button className="p-2 text-gray-400 hover:bg-white rounded"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <h3 className="text-lg font-bold text-gray-800 mb-6">Hatua Haraka</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition">
              <p className="font-medium text-blue-700">➕ Mwanajamii Mpya</p>
              <p className="text-sm text-blue-600 mt-1">Ongeza mwanajamii mpya</p>
            </button>
            <button className="w-full text-left p-4 bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200 transition">
              <p className="font-medium text-purple-700">📅 Mpango Mpya</p>
              <p className="text-sm text-purple-600 mt-1">Tengeneza mpango mpya</p>
            </button>
            <button className="w-full text-left p-4 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition">
              <p className="font-medium text-green-700">💚 Mchango Mpya</p>
              <p className="text-sm text-green-600 mt-1">Rekebisha mchango mpya</p>
            </button>
            <button className="w-full text-left p-4 bg-orange-50 hover:bg-orange-100 rounded-lg border border-orange-200 transition">
              <p className="font-medium text-orange-700">📊 Ripoti</p>
              <p className="text-sm text-orange-600 mt-1">Angalia ripoti za kanisa</p>
            </button>
          </div>
        </Card>
      </div>

      {/* Events Section */}
      <Card className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-800">Mipango Inayokuja</h3>
            <p className="text-sm text-gray-500 mt-1">Oganisha na jadili mipango ya kanisa</p>
          </div>
          <Button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700">
            <Plus className="h-4 w-4" />
            Mpango Mpya
          </Button>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">Hakuna mipango itakayokuja</p>
            <p className="text-sm text-gray-400 mt-1">Anza kwa kutengeneza mpango mpya</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {events.map((event, idx) => (
              <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:shadow-md transition">
                <p className="font-semibold text-gray-800">{event.name}</p>
                <p className="text-sm text-gray-500 mt-1">{event.date}</p>
                <div className="flex gap-2 mt-3">
                  <button className="text-xs px-3 py-1 bg-purple-100 text-purple-700 rounded hover:bg-purple-200">Hariri</button>
                  <button className="text-xs px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200">Futa</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
};

export default MsharikaaDashboard;
