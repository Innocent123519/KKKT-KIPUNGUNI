import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Edit, 
  Download,
  Wallet,
  Users,
  Church,
  Award,
  Home,
  ArrowLeft
} from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';

const MemberProfile = () => {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching member data
    setTimeout(() => {
      const mockMember = {
        id: id || 'current',
        name: 'John Doe',
        phone: '+255 712 345 678',
        email: 'john@example.com',
        address: 'Mtaa wa Kijito, Kata ya Mwenge, Dar es Salaam',
        birthDate: '1990-05-15',
        joinDate: '2020-01-20',
        jumuiya: 'Vijana',
        spiritualStatus: 'Imebatizwa',
        maritalStatus: 'Nimeoa',
        gender: 'ME',
        pledgeAmount: 450000,
        paidAmount: 200000,
        balance: 250000,
        totalContributions: 1200000,
        lastContribution: '2024-01-15',
        eventsAttended: 24,
        groups: ['Kikundi cha Vijana', 'Kwaya Kuu'],
        status: 'active'
      };
      setMember(mockMember);
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Inapakia taarifa za mshirika...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <Link to="/members" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-2">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Rudi kwenye Orodha
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Profaili ya Mshirika</h1>
          <p className="text-gray-600">Taarifa za kina za mshirika</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Badilisha
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Pakua Profaili
          </Button>
        </div>
      </div>

      {/* Main Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Personal Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Info Card */}
          <Card title="Taarifa Binafsi">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center">
                  <User className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Jina Kamili</p>
                    <p className="font-semibold">{member.name}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Nambari ya Simu</p>
                    <p className="font-semibold">{member.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Barua Pepe</p>
                    <p className="font-semibold">{member.email}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Anwani</p>
                    <p className="font-semibold">{member.address}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Tarehe ya Kuzaliwa</p>
                    <p className="font-semibold">{member.birthDate}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Tarehe ya Kujiunga</p>
                    <p className="font-semibold">{member.joinDate}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Church Info Card */}
          <Card title="Taarifa za Kanisa">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <Church className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Jumuiya</p>
                <p className="font-bold text-blue-700">{member.jumuiya}</p>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Hali ya Kiroho</p>
                <p className="font-bold text-green-700">{member.spiritualStatus}</p>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <Home className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Hali ya Ndoa</p>
                <p className="font-bold text-purple-700">{member.maritalStatus}</p>
              </div>
            </div>
            
            {/* Groups */}
            <div className="mt-6">
              <p className="text-sm font-medium text-gray-700 mb-3">Vikundi Anavyoshiriki:</p>
              <div className="flex flex-wrap gap-2">
                {member.groups.map((group, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                    {group}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Stats & Actions */}
        <div className="space-y-6">
          {/* Stats Card */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Takwimu</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Jumla ya Michango</p>
                <p className="text-2xl font-bold text-green-600">
                  TZS {member.totalContributions.toLocaleString()}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Matukio Aliyoshiriki</p>
                <p className="text-2xl font-bold text-blue-600">
                  {member.eventsAttended}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Muda wa Ushirika</p>
                <p className="text-2xl font-bold text-purple-600">
                  4 Miaka
                </p>
              </div>
            </div>
          </Card>

          {/* Pledge Status Card */}
          <Card title="Hali ya Ahadi">
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Ahadi Jumla:</span>
                <span className="font-bold">TZS {member.pledgeAmount.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Imelipwa:</span>
                <span className="font-bold text-green-600">
                  TZS {member.paidAmount.toLocaleString()}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Baki:</span>
                <span className="font-bold text-red-600">
                  TZS {member.balance.toLocaleString()}
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Maendeleo</span>
                  <span>{Math.round((member.paidAmount / member.pledgeAmount) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${(member.paidAmount / member.pledgeAmount) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <Button className="w-full mt-4">
                <Wallet className="h-4 w-4 mr-2" />
                Rekodi Malipo
              </Button>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card title="Vitendo Vya Haraka">
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Phone className="h-4 w-4 mr-2" />
                Piga Simu
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Mail className="h-4 w-4 mr-2" />
                Tuma Barua Pepe
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="h-4 w-4 mr-2" />
                Ongeza Kikundi
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Contributions */}
      <Card title="Michango ya Hivi Karibuni" className="mt-6">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Tarehe</th>
                <th className="text-left py-3 px-4">Aina</th>
                <th className="text-left py-3 px-4">Maelezo</th>
                <th className="text-left py-3 px-4">Kiasi</th>
                <th className="text-left py-3 px-4">Njia</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">2024-01-15</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                    Jengo
                  </span>
                </td>
                <td className="py-3 px-4">Ahadi ya jengo</td>
                <td className="py-3 px-4 font-bold">TZS 200,000</td>
                <td className="py-3 px-4">M-Pesa</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">2024-01-10</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                    Sadaka
                  </span>
                </td>
                <td className="py-3 px-4">Sadaka ya Jumapili</td>
                <td className="py-3 px-4 font-bold">TZS 50,000</td>
                <td className="py-3 px-4">Pesa Taslimu</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default MemberProfile;