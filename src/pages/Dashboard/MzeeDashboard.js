import React, { useState } from 'react';
import { Calendar, AlertCircle, Plus } from 'lucide-react';
import Card from '../../components/Common/Card';
import toast from 'react-hot-toast';

const MzeeDashboard = () => {
  const [events, setEvents] = useState([]);

  const [members] = useState([]);

  const [showAddEvent, setShowAddEvent] = useState(false);

  const handleAddEvent = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newEvent = {
      id: Date.now(),
      title: formData.get('title'),
      date: formData.get('date'),
      time: formData.get('time'),
      location: formData.get('location')
    };
    setEvents([...events, newEvent]);
    setShowAddEvent(false);
    toast.success('Matukio yameongezwa');
    e.target.reset();
  };

  const handleDeleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
    toast.success('Matukio yamefutwa');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard ya Mzee wa Kanisa</h1>
      
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Wanachama Wote</h3>
          <p className="text-3xl font-bold text-blue-600">{members.length}</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Wanachama Wakimbi</h3>
          <p className="text-3xl font-bold text-green-600">{members.filter(m => m.status === 'Active').length}</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Matukio Yajayo</h3>
          <p className="text-3xl font-bold text-purple-600">{events.length}</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Events Management */}
        <Card title="Usimamizi wa Matukio">
          <div className="space-y-3">
            <button 
              onClick={() => setShowAddEvent(true)}
              className="w-full flex items-center justify-center gap-2 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" /> Ongeza Matukio
            </button>

            {/* Add Event Form */}
            {showAddEvent && (
              <form onSubmit={handleAddEvent} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <input
                  type="text"
                  name="title"
                  placeholder="Jina la Matukio"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                />
                <input
                  type="date"
                  name="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                />
                <input
                  type="time"
                  name="time"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                />
                <input
                  type="text"
                  name="location"
                  placeholder="Mahali"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                  >
                    Hifadhi
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddEvent(false)}
                    className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500"
                  >
                    Ghairi
                  </button>
                </div>
              </form>
            )}

            {/* Events List */}
            <div className="max-h-64 overflow-y-auto">
              {events.map(event => (
                <div key={event.id} className="p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200">
                  <p className="font-medium text-sm">{event.title}</p>
                  <p className="text-xs text-gray-600">{event.date} • {event.time}</p>
                  <p className="text-xs text-gray-600">📍 {event.location}</p>
                  <button
                    onClick={() => handleDeleteEvent(event.id)}
                    className="text-xs text-red-600 hover:text-red-800 mt-2"
                  >
                    Futa
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Members Overview */}
        <Card title="Muonekano wa Wanachama">
          <div className="space-y-3">
            <div className="p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
              <p className="text-sm font-medium text-gray-800">Wanachama Wakimbi</p>
              <p className="text-lg font-bold text-green-600">{members.filter(m => m.status === 'Active').length}</p>
            </div>
            <div className="p-3 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg">
              <p className="text-sm font-medium text-gray-800">Jumla ya Wanachama</p>
              <p className="text-lg font-bold text-yellow-600">{members.length}</p>
            </div>
            
            {/* Members List */}
            <div className="max-h-48 overflow-y-auto">
              <p className="text-xs font-semibold text-gray-600 mb-2">WANACHAMA WACHANGAMUU:</p>
              {members.map(member => (
                <div key={member.id} className="p-2 bg-gray-50 rounded-lg mb-1">
                  <p className="text-sm font-medium">{member.name}</p>
                  <p className="text-xs text-gray-500">Tangu {member.joinDate}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Important Information */}
      <Card title="Taarifa Muhimu">
        <div className="space-y-3">
          <div className="p-3 bg-blue-50 rounded-lg flex gap-2">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-blue-900">Wajibu wa Mzee wa Kanisa</p>
              <p className="text-xs text-blue-700 mt-1">
                • Kusimamia wanachama na shughuli za kanisa<br/>
                • Kuandaa na kuongoza matukio<br/>
                • Kufanya uthibitisho wa wanachama wapya<br/>
                • Kusimama kama kuelezi kwa wanachama
              </p>
            </div>
          </div>

          <div className="p-3 bg-purple-50 rounded-lg flex gap-2">
            <Calendar className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-purple-900">Matukio Yajayo</p>
              <p className="text-xs text-purple-700 mt-1">
                Matukio {events.length} yameandaliwa. Angalia sehemu ya matukio kwa taarifa zaidi.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MzeeDashboard;