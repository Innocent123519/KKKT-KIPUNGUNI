import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Upload, ArrowLeft, Sparkles, Lock, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import { registerMsharika } from '../../services/authService';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';

const RegistrationEnhanced = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [newMemberId, setNewMemberId] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;
  
  const [formData, setFormData] = useState({
    // Personal Information
    personalInfo: {
      firstName: '',
      lastName: '',
      gender: '',
      dateOfBirth: '',
      phone: '',
      email: '',
      profileImage: null
    },
    
    // Family Information
    familyInfo: {
      maritalStatus: 'NOT_SPECIFIED',
      spouseName: '',
      numberOfChildren: 0,
      children: []
    },
    
    // Membership Information
    membershipInfo: {
      communityName: '',
      dateOfRegistration: new Date().toISOString().split('T')[0],
      status: 'ACTIVE'
    },
    
    // Spiritual Status
    spiritualStatus: {
      isBaptized: false,
      baptismDate: '',
      isConfirmed: false,
      confirmationDate: ''
    },
    
    // Building & Pledges
    building: {
      hasPledged: false,
      pledgeAmount: 0
    },
    
    membershipReinforcement: {
      currentAmount: 0,
      targetAmount: 0,
      status: 'PENDING'
    }
    ,
    // Credentials for login (card number + password)
    credentials: {
      useExistingCard: false,
      cardNumber: '',
      password: '',
      confirmPassword: ''
    }
  });

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleInputChange('personalInfo', 'profileImage', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateStep = () => {
    if (currentStep === 1) {
      const { firstName, lastName, phone, email } = formData.personalInfo;
      if (!firstName || !lastName || !phone || !email) {
        toast.error('Tafadhali jaza taarifa zote za kibinafsi');
        return false;
      }
    } else if (currentStep === 2) {
      if (!formData.membershipInfo.communityName) {
        toast.error('Tafadhali chagua jamii');
        return false;
      }
    } else if (currentStep === 5) {
      const { useExistingCard, cardNumber, password, confirmPassword } = formData.credentials;
      if (useExistingCard) {
        if (!cardNumber || !/^\d+$/.test(cardNumber)) {
          toast.error('Tafadhali weka namba sahihi ya kadi (tarakimu tu)');
          return false;
        }
      }

      if (!password || password.length < 6) {
        toast.error('Tafadhali weka nenosiri lenye angalau herufi 6');
        return false;
      }

      if (password !== confirmPassword) {
        toast.error('Nenosiri halifanani. Tafadhali ruhusu nakuuza tena');
        return false;
      }
    }
    return true;
  };

  // Try to get next sequential card number from backend; fallback to localStorage
  const getNextCardNumber = async () => {
    try {
      const res = await fetch('/api/members/next-card');
      if (res.ok) {
        const data = await res.json();
        if (data && data.nextCard) return String(data.nextCard);
      }
    } catch (err) {
      // ignore and fallback
    }

    // Fallback: localStorage counter, start at 1
    const key = 'member_card_counter';
    let counter = parseInt(localStorage.getItem(key), 10) || 0;
    counter += 1;
    localStorage.setItem(key, String(counter));
    return String(counter);
  };

  const handleNextStep = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const handlePreviousStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setLoading(true);

    try {
      // Ensure card number exists: generate if not provided and not using existing
      const creds = formData.credentials || {};
      if (!creds.useExistingCard && (!creds.cardNumber || creds.cardNumber === '')) {
        const next = await getNextCardNumber();
        handleInputChange('credentials', 'cardNumber', next);
        formData.credentials.cardNumber = next;
      }

      // Prepare payload (don't send confirmPassword)
      const payload = {
        ...formData,
        credentials: {
          useExistingCard: formData.credentials.useExistingCard,
          cardNumber: formData.credentials.cardNumber,
          password: formData.credentials.password
        }
      };

      // Try backend first
      try {
        const response = await fetch('/api/members', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('church_token')}`
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error('Backend unavailable');

        const result = await response.json();
        setNewMemberId(result.data?._id || result.data);
        toast.success(`${formData.personalInfo.firstName} amesajiliwa kikamilifu!`);
        setRegistrationSuccess(true);
      } catch (backendErr) {
        // Fallback to local registration (authService)
        try {
          const regData = {
            email: formData.personalInfo.email,
            password: formData.credentials.password,
            firstName: formData.personalInfo.firstName,
            lastName: formData.personalInfo.lastName,
            cardNumber: formData.credentials.cardNumber,
            personalInfo: formData.personalInfo,
            contact: { phone: formData.personalInfo.phone },
            membershipInfo: formData.membershipInfo,
            familyInfo: formData.familyInfo,
            building: formData.building,
            membershipReinforcement: formData.membershipReinforcement
          };

          const localRes = await registerMsharika(regData);
          if (localRes && localRes.success) {
            setNewMemberId(localRes.user.id);
            toast.success(`${formData.personalInfo.firstName} amesajiliwa kikamilifu!`);
            setRegistrationSuccess(true);
          } else {
            throw new Error(localRes.message || 'Usajili umeanguka');
          }
        } catch (localErr) {
          throw localErr;
        }
      }

    } catch (error) {
      toast.error(error.message || 'Hitilafu katika usajili');
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (registrationSuccess) {
    const copyToClipboard = (text) => {
      navigator.clipboard.writeText(text);
      toast.success('Kunakiliwa kwenye clipboard!');
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4 flex items-center justify-center">
        <style>{`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-slide-in {
            animation: slideIn 0.6s ease-out;
          }
        `}</style>
        
        <div className="max-w-2xl w-full">
          <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-3xl p-8 sm:p-12 text-white border border-white/10 shadow-2xl animate-slide-in">
            <div className="text-center">
              <div className="mx-auto w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <CheckCircle className="h-12 w-12 text-white" />
              </div>
              
              <h2 className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text text-transparent">Hongera!</h2>
              <p className="text-xl text-blue-100 mb-8">
                Mwanachama <strong>{formData.personalInfo.firstName} {formData.personalInfo.lastName}</strong> amesajiliwa kikamilifu!
              </p>
            </div>

            {/* Taarifa Important za Akaunti */}
            <div className="space-y-4 mb-8">
              {/* Member ID */}
              <div className="bg-gradient-to-r from-blue-500/30 to-blue-600/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/30 hover:border-blue-400/60 transition-all">
                <p className="text-sm text-blue-200 mb-3 font-semibold">Namba ya Mwanachama</p>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-3xl font-bold text-blue-200 font-mono break-all">{newMemberId}</p>
                  <button
                    onClick={() => copyToClipboard(newMemberId)}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg transition-all transform hover:scale-105 whitespace-nowrap"
                  >
                    Nakili
                  </button>
                </div>
              </div>

              {/* Card Number */}
              <div className="bg-gradient-to-r from-purple-500/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/30 hover:border-purple-400/60 transition-all">
                <p className="text-sm text-purple-200 mb-3 font-semibold">Namba ya Kadi (kwa kuingia)</p>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Lock className="h-5 w-5 text-purple-300" />
                    <p className="text-3xl font-bold text-purple-200 font-mono">{formData.credentials.cardNumber}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(formData.credentials.cardNumber)}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg transition-all transform hover:scale-105 whitespace-nowrap"
                  >
                    Nakili
                  </button>
                </div>
              </div>

              {/* Password */}
              <div className="bg-gradient-to-r from-orange-500/30 to-orange-600/30 backdrop-blur-sm rounded-2xl p-6 border border-orange-400/30 hover:border-orange-400/60 transition-all">
                <p className="text-sm text-orange-200 mb-3 font-semibold">Nenosiri Lako (kwa kuingia)</p>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-orange-300" />
                    <p className="text-3xl font-bold text-orange-200 font-mono">••••••••</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(formData.credentials.password)}
                    className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg transition-all transform hover:scale-105 whitespace-nowrap"
                  >
                    Nakili
                  </button>
                </div>
                <p className="text-xs text-orange-200 mt-3">⚠️ Hakuhakiki nenosiri hii baada ya kunataka!</p>
              </div>
            </div>

            {/* Arifa Muhimu */}
            <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-2xl p-4 mb-8">
              <p className="text-sm text-yellow-200 font-semibold mb-2">
                ⚠️ Arifa Muhimu:
              </p>
              <ul className="text-sm text-yellow-100 space-y-1">
                <li>• Andika namba ya kadi na nenosiri kwenye mahali salama</li>
                <li>• Nenosiri hii si inayoonyeshwa tena kwa mteja</li>
                <li>• Unaweza kubadilisha nenosiri baada ya kuingia</li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/login')}
                className="flex-1 py-4 px-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold rounded-lg transition-all transform hover:scale-105 hover:shadow-lg"
              >
                Ingia Kwa Akaunti Yako
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex-1 py-4 px-6 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-all transform hover:scale-105"
              >
                Rudi Nyumbani
              </button>
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-6 bg-blue-500/10 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/20 text-center">
            <p className="text-sm text-blue-200">
              Kwa maswali au msaada, wasiliana na timu ya usimamizi wa kanisa.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Sajili Mwanachama Mpya</h1>
          <p className="text-gray-600">Hatua {currentStep} ya {totalSteps}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <Card className="mb-6">
        <div className="flex items-center justify-between">
          {['A','B','C','D','E','F'].map((letter, index) => (
            <div key={letter} className="flex items-center flex-1 cursor-pointer" onClick={() => setCurrentStep(index+1)}>
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  index + 1 <= currentStep 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {letter}
              </div>
              {index < totalSteps - 1 && (
                <div 
                  className={`flex-1 h-1 mx-2 ${
                    index + 1 < currentStep ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </Card>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Personal Information */}
        {currentStep === 1 && (
          <Card title="Taarifa za Kibinafsi">
            <div className="space-y-6">
              {/* Profile Image Upload */}
              <div className="flex justify-center mb-6">
                <label className="cursor-pointer">
                  <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center border-4 border-dashed border-gray-300 hover:border-blue-500 transition">
                    {formData.personalInfo.profileImage ? (
                      <img 
                        src={formData.personalInfo.profileImage} 
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <div className="text-center">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <span className="text-xs text-gray-500">Picha</span>
                      </div>
                    )}
                  </div>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Jina la Kwanza"
                  type="text"
                  value={formData.personalInfo.firstName}
                  onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
                  required
                />
                <Input
                  label="Jina la Ukoo"
                  type="text"
                  value={formData.personalInfo.lastName}
                  onChange={(e) => handleInputChange('personalInfo', 'lastName', e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Jinsia</label>
                  <select
                    value={formData.personalInfo.gender}
                    onChange={(e) => handleInputChange('personalInfo', 'gender', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Chagua Jinsia</option>
                    <option value="MALE">Mwanaume</option>
                    <option value="FEMALE">Mwanamke</option>
                  </select>
                </div>
                <Input
                  label="Tarehe ya Kuzaliwa"
                  type="date"
                  value={formData.personalInfo.dateOfBirth}
                  onChange={(e) => handleInputChange('personalInfo', 'dateOfBirth', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Namba ya Simu"
                  type="tel"
                  value={formData.personalInfo.phone}
                  onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                  required
                />
                <Input
                  label="Barua Pepe"
                  type="email"
                  value={formData.personalInfo.email}
                  onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                  required
                />
              </div>
            </div>
          </Card>
        )}

        {/* Step 2: Membership Information */}
        {currentStep === 2 && (
          <Card title="Taarifa za Usharika">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jamii ya Kanisa</label>
                <select
                  value={formData.membershipInfo.communityName}
                  onChange={(e) => handleInputChange('membershipInfo', 'communityName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Chagua Jamii</option>
                  <option value="Kipunguni A">Kipunguni A</option>
                  <option value="Kipunguni B">Kipunguni B</option>
                  <option value="Kipunguni C">Kipunguni C</option>
                </select>
              </div>

              <Input
                label="Tarehe ya Kusajili"
                type="date"
                value={formData.membershipInfo.dateOfRegistration}
                onChange={(e) => handleInputChange('membershipInfo', 'dateOfRegistration', e.target.value)}
              />

              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-medium text-gray-800 mb-4">Hadhi ya Kiroho</h3>
                <div className="space-y-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.spiritualStatus.isBaptized}
                      onChange={(e) => handleInputChange('spiritualStatus', 'isBaptized', e.target.checked)}
                      className="rounded"
                    />
                    <span className="ml-2">Nimebatizwa</span>
                  </label>
                  {formData.spiritualStatus.isBaptized && (
                    <Input
                      label="Tarehe ya Ubatizo"
                      type="date"
                      value={formData.spiritualStatus.baptismDate}
                      onChange={(e) => handleInputChange('spiritualStatus', 'baptismDate', e.target.value)}
                    />
                  )}
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.spiritualStatus.isConfirmed}
                      onChange={(e) => handleInputChange('spiritualStatus', 'isConfirmed', e.target.checked)}
                      className="rounded"
                    />
                    <span className="ml-2">Nimepokea Kipaimara</span>
                  </label>
                  {formData.spiritualStatus.isConfirmed && (
                    <Input
                      label="Tarehe ya Kipaimara"
                      type="date"
                      value={formData.spiritualStatus.confirmationDate}
                      onChange={(e) => handleInputChange('spiritualStatus', 'confirmationDate', e.target.value)}
                    />
                  )}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Step 3: Family Information */}
        {currentStep === 3 && (
          <Card title="Taarifa za Familia">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Hadhi ya Ndoa</label>
                <select
                  value={formData.familyInfo.maritalStatus}
                  onChange={(e) => handleInputChange('familyInfo', 'maritalStatus', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="NOT_SPECIFIED">Sijaeleza</option>
                  <option value="SINGLE">Simba</option>
                  <option value="MARRIED">Nimeoa</option>
                  <option value="DIVORCED">Nimeachana</option>
                  <option value="WIDOWED">Mjane</option>
                </select>
              </div>

              {formData.familyInfo.maritalStatus === 'MARRIED' && (
                <Input
                  label="Jina la Mke/Mume"
                  type="text"
                  value={formData.familyInfo.spouseName}
                  onChange={(e) => handleInputChange('familyInfo', 'spouseName', e.target.value)}
                />
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Idadi ya Watoto</label>
                <Input
                  type="number"
                  value={formData.familyInfo.numberOfChildren}
                  onChange={(e) => handleInputChange('familyInfo', 'numberOfChildren', parseInt(e.target.value) || 0)}
                  min="0"
                />
              </div>
            </div>
          </Card>
        )}

        {/* Step 4: Pledges & Commitments */}
        {currentStep === 4 && (
          <Card title="Ahadi na Muhtasari wa Usharika">
            <div className="space-y-6">
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <h3 className="font-medium text-gray-800 mb-4">Ahadi ya Jengo</h3>
                <label className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    checked={formData.building.hasPledged}
                    onChange={(e) => handleInputChange('building', 'hasPledged', e.target.checked)}
                    className="rounded"
                  />
                  <span className="ml-2">Nataka kutoa ahadi kwa jengo</span>
                </label>

                {formData.building.hasPledged && (
                  <Input
                    label="Kiasi cha Ahadi (TZS)"
                    type="number"
                    value={formData.building.pledgeAmount}
                    onChange={(e) => handleInputChange('building', 'pledgeAmount', parseFloat(e.target.value) || 0)}
                    min="0"
                  />
                )}
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <h3 className="font-medium text-gray-800 mb-4">Muhtasari wa Usharika</h3>
                <Input
                  label="Lengo la Matumizi ya Usharika (TZS)"
                  type="number"
                  value={formData.membershipReinforcement.targetAmount}
                  onChange={(e) => handleInputChange('membershipReinforcement', 'targetAmount', parseFloat(e.target.value) || 0)}
                  min="0"
                />
                <p className="text-sm text-gray-500 mt-2">
                  Hii ni lengo la pesa unayokataka kulingana na muhtasari wa usharika wako
                </p>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-4">
                  ✅ Tafadhali kumbuka kuwa maelezo haya yatakubaini kama mwanachama mfumo huu na utapata 
                  huduma zote za kanisa ikiwa ni pamoja na history ya michango, ripoti, na uzajifunza wa 
                  vikundi mbalimbali.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Step 5: Credentials (Card number + Password) */}
        {currentStep === 5 && (
          <Card title="Taarifa za Akaunti (Kadi & Nenosiri)">
            <div className="space-y-6">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={formData.credentials.useExistingCard}
                  onChange={(e) => handleInputChange('credentials', 'useExistingCard', e.target.checked)}
                  className="rounded"
                />
                <span>Nina namba ya kadi tayari (nitaitumia)</span>
              </label>

              {formData.credentials.useExistingCard ? (
                <Input
                  label="Namba ya Kadi (tarakimu tu)"
                  type="text"
                  value={formData.credentials.cardNumber}
                  onChange={(e) => handleInputChange('credentials', 'cardNumber', e.target.value.replace(/\D/g, ''))}
                  placeholder="Ingiza namba ya kadi yako"
                  required
                />
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">Tafadhali chagua namba ya kadi au utengeneze mpya.</p>
                  <div className="flex gap-2">
                    <Input
                      label="Namba ya Kadi (hiari)"
                      type="text"
                      value={formData.credentials.cardNumber}
                      onChange={(e) => handleInputChange('credentials', 'cardNumber', e.target.value.replace(/\D/g, ''))}
                      placeholder="Weka namba ya kadi au bonyeza 'Tengeneza'"
                    />
                    <Button
                      type="button"
                      onClick={async () => {
                        const next = await getNextCardNumber();
                        handleInputChange('credentials', 'cardNumber', next);
                        toast.success('Namba ya kadi imetengenezwa');
                      }}
                    >
                      Tengeneza
                    </Button>
                  </div>
                </div>
              )}

              <Input
                label="Nenosiri"
                type="password"
                value={formData.credentials.password}
                onChange={(e) => handleInputChange('credentials', 'password', e.target.value)}
                required
              />

              <Input
                label="Rudia Nenosiri"
                type="password"
                value={formData.credentials.confirmPassword}
                onChange={(e) => handleInputChange('credentials', 'confirmPassword', e.target.value)}
                required
              />
            </div>
          </Card>
        )}

        {/* Step 6: Review & Submit */}
        {currentStep === 6 && (
          <Card title="Muhtasari & Kumaliza Usajili">
            <div className="space-y-4">
              <h3 className="font-medium">Taarifa za Mwanachama</h3>
              <p>{formData.personalInfo.firstName} {formData.personalInfo.lastName}</p>
              <p>{formData.personalInfo.phone} — {formData.personalInfo.email}</p>

              <h3 className="font-medium mt-4">Jamii</h3>
              <p>{formData.membershipInfo.communityName}</p>

              <h3 className="font-medium mt-4">Kadi & Akaunti</h3>
              <p>Namba ya Kadi: {formData.credentials.cardNumber || 'Haijatengwa'}</p>

              <div className="mt-4">
                <p className="text-sm text-gray-600">Kagua habari hapo juu kisha bonyeza "Kumaliza Usajili".</p>
              </div>
            </div>
          </Card>
        )}

        {/* Navigation Buttons */}
        <Card className="mt-6">
          <div className="flex justify-between items-center">
            <Button
              onClick={handlePreviousStep}
              variant="outline"
              disabled={currentStep === 1}
            >
              ← Nyuma
            </Button>
            
            {currentStep < totalSteps ? (
              <Button
                onClick={handleNextStep}
                variant="primary"
              >
                Mbele →
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? 'Inaandika...' : 'Kumalizia Usajili'}
              </Button>
            )}
          </div>
        </Card>
      </form>
    </div>
  );
};

export default RegistrationEnhanced;
