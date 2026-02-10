import React, { useState } from 'react';
import { Settings, Save, Users, Bell, Shield, Database, Globe, Download, Upload } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';
import toast from 'react-hot-toast';

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    churchName: 'KKKT KIPUNGUNI "B"',
    diocese: 'Dayosisi ya Mashariki na Pwani',
    contactPhone: '+255 123 456 789',
    contactEmail: 'info@kkktkipunguni.tz',
    financialYear: '2024',
    defaultPledgeTypes: ['Jengo', 'Uwakili', 'Imarisha Usharika', 'Sadaka'],
    autoBackup: true,
    backupFrequency: 'daily',
    notificationEnabled: true,
    systemLanguage: 'sw',
    currency: 'TZS'
  });

  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('churchSettings', JSON.stringify(settings));
      toast.success('Mipangilio imehifadhiwa!');
      setLoading(false);
    }, 1000);
  };

  const handleBackup = () => {
    toast.success('Inafanya backup ya database... Hii itachukua dakika chache');
  };

  const handleRestore = () => {
    toast.success('Inarestore database...');
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Mipangilio ya Mfumo</h1>
          <p className="text-gray-600">Dhibiti na urekebishe mipangilio ya mfumo</p>
        </div>
        <Button onClick={handleSave} loading={loading}>
          <Save className="h-4 w-4 mr-2" />
          {loading ? 'Inahifadhi...' : 'Hifadhi Mpangilio'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Information Settings Card */}
        <Card title="Taarifa za Kanisa" icon={<Settings className="h-5 w-5" />}>
          <div className="space-y-4">
            <Input
              label="Jina la Kanisa"
              value={settings.churchName}
              onChange={(e) => handleSettingChange('churchName', e.target.value)}
              fullWidth
            />
            <Input
              label="Dayosisi"
              value={settings.diocese}
              onChange={(e) => handleSettingChange('diocese', e.target.value)}
              fullWidth
            />
            <Input
              label="Namba ya Simu"
              value={settings.contactPhone}
              onChange={(e) => handleSettingChange('contactPhone', e.target.value)}
              fullWidth
            />
            <Input
              label="Barua Pepe"
              type="email"
              value={settings.contactEmail}
              onChange={(e) => handleSettingChange('contactEmail', e.target.value)}
              fullWidth
            />
            <Input
              label="Mwaka wa Fedha"
              value={settings.financialYear}
              onChange={(e) => handleSettingChange('financialYear', e.target.value)}
              fullWidth
            />
          </div>
        </Card>

        {/* Pledge Settings Card */}
        <Card title="Aina za Ahadi" icon={<Users className="h-5 w-5" />}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Aina za Ahadi (zitengeneze kwa mkato)
              </label>
              <div className="space-y-2">
                {settings.defaultPledgeTypes.map((type, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span>{type}</span>
                    <button
                      onClick={() => {
                        const newTypes = [...settings.defaultPledgeTypes];
                        newTypes.splice(index, 1);
                        handleSettingChange('defaultPledgeTypes', newTypes);
                      }}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Ondoa
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex space-x-2">
                <input
                  type="text"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Andika aina mpya ya ahadi"
                  id="newPledgeType"
                />
                <Button
                  size="sm"
                  onClick={() => {
                    const input = document.getElementById('newPledgeType');
                    if (input.value.trim()) {
                      handleSettingChange('defaultPledgeTypes', [...settings.defaultPledgeTypes, input.value.trim()]);
                      input.value = '';
                    }
                  }}
                >
                  Ongeza
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Notification Settings Card */}
        <Card title="Arifa" icon={<Bell className="h-5 w-5" />}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Washa Arifa</h3>
                <p className="text-sm text-gray-500">Pokea arifa kuhusu matukio muhimu</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={settings.notificationEnabled}
                  onChange={(e) => handleSettingChange('notificationEnabled', e.target.checked)}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </Card>

        {/* System Settings Card */}
        <Card title="Mipangilio ya Mfumo" icon={<Shield className="h-5 w-5" />}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Lugha ya Mfumo
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.systemLanguage}
                onChange={(e) => handleSettingChange('systemLanguage', e.target.value)}
              >
                <option value="sw">Kiswahili</option>
                <option value="en">English</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sarafu
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings.currency}
                onChange={(e) => handleSettingChange('currency', e.target.value)}
              >
                <option value="TZS">TZS - Shilingi ya Tanzania</option>
                <option value="USD">USD - Dola ya Marekani</option>
                <option value="EUR">EUR - Euro</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Backup Settings Card */}
        <Card title="Backup ya Database" icon={<Database className="h-5 w-5" />}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Backup ya Kiotomatiki</h3>
                <p className="text-sm text-gray-500">Fanya backup moja kwa moja</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={settings.autoBackup}
                  onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            
            {settings.autoBackup && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mara ngapi backup
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={settings.backupFrequency}
                  onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
                >
                  <option value="daily">Kila Siku</option>
                  <option value="weekly">Kila Wiki</option>
                  <option value="monthly">Kila Mwezi</option>
                </select>
              </div>
            )}

            <div className="flex space-x-3 pt-4">
              <Button variant="outline" onClick={handleBackup} className="flex-1">
                <Download className="h-4 w-4 mr-2" />
                Backup Sasa
              </Button>
              <Button variant="outline" onClick={handleRestore} className="flex-1">
                <Upload className="h-4 w-4 mr-2" />
                Restore Database
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-8">
        <Card title="Taarifa za Mfumo" icon={<Globe className="h-5 w-5" />}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-700">Toleo la Mfumo</h3>
              <p className="text-lg font-semibold">v1.2.0</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-700">Database</h3>
              <p className="text-lg font-semibold">SQLite 3.35</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-700">Mwisho wa Backup</h3>
              <p className="text-lg font-semibold">24 Nov 2024</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SystemSettings;