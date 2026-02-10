import React, { useState } from 'react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';

const EventsManagement = () => {
  const [events] = useState([
    { id: 1, name: 'Mkutano wa Wazee', date: '2024-01-20', location: 'Ukumbi wa Kanisa', attendees: 42 },
    { id: 2, name: 'Mazoezi ya Kwaya', date: '2024-01-22', location: 'Chumba cha Kwaya', attendees: 85 },
    { id: 3, name: 'Shughuli za Uinjilisti', date: '2024-01-27', location: 'Mtaa wa Kijito', attendees: 156 }
  ]);

  const [newEvent, setNewEvent] = useState({
    name: '',
    date: '',
    location: '',
    description: ''
  });

  const handleAddEvent = (e) => {
    e.preventDefault();
    alert('Tukio limeongezwa!');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Usimamizi wa Matukio</h1>
        <Button>
          + Unda Tukio
        </Button>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Matukio Yajayo</h3>
          <p className="text-3xl font-bold text-blue-600">4</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Waliosajiliwa</h3>
          <p className="text-3xl font-bold text-green-600">758</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Ushiriki wa Wastani</h3>
          <p className="text-3xl font-bold text-purple-600">78%</p>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Matukio Yaliyomalizika</h3>
          <p className="text-3xl font-bold text-yellow-600">12</p>
        </Card>
      </div>
      
      {/* Add Event Form */}
      <Card title="Unda Tukio Jipya" className="mb-6">
        <form onSubmit={handleAddEvent}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input
              label="Jina la Tukio"
              placeholder="Mf. Mkutano wa Wazee"
              value={newEvent.name}
              onChange={(e) => setNewEvent({...newEvent, name: e.target.value})}
              required
            />
            
            <Input
              label="Tarehe"
              type="date"
              value={newEvent.date}
              onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
              required
            />
            
            <Input
              label="Mahali"
              placeholder="Ukumbi wa Kanisa"
              value={newEvent.location}
              onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Maelezo
            </label>
            <textarea
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows="3"
              placeholder="Eleza kwa ufupi kuhusu tukio hili..."
              value={newEvent.description}
              onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
            ></textarea>
          </div>
          
          <div>
            <Button type="submit" className="w-full">
              Hifadhi Tukio
            </Button>
          </div>
        </form>
      </Card>
      
      {/* Events List */}
      <Card title="Orodha ya Matukio">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Jina la Tukio</th>
                <th className="text-left py-3">Tarehe</th>
                <th className="text-left py-3">Mahali</th>
                <th className="text-left py-3">Washiriki</th>
                <th className="text-left py-3">Vitendo</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 font-medium">{event.name}</td>
                  <td className="py-3">{event.date}</td>
                  <td className="py-3">{event.location}</td>
                  <td className="py-3">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                      {event.attendees} watu
                    </span>
                  </td>
                  <td className="py-3">
                    <button className="text-blue-600 hover:text-blue-800 mr-3">
                      Angalia
                    </button>
                    <button className="text-green-600 hover:text-green-800">
                      Hariri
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

export default EventsManagement;