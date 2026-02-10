import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, CheckCircle, Upload, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';

const ComprehensiveRegistration = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [newMemberId, setNewMemberId] = useState('');
  const [newCardNumber, setNewCardNumber] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;
  
  const [formData, setFormData] = useState({
    // A. Taarifa Binafsi
    personalInfo: {
      firstName: '',
      lastName: '',
      gender: '',
      dateOfBirth: '',
      profileImage: null
    },

    // B. Wategemezi
    dependents: [],
    
    // C. Mawasiliano
    contact: {
      primaryPhone: '',
      secondaryPhone: '',
      email: '',
      physicalAddress: {
        street: '',
        ward: '',
        district: '',
        region: ''
      },
      emergencyContact: {
        name: '',
        phone: '',
        relationship: ''
      }
    },

    // D. Elimu na Ujuzi
    education: {
      level: 'PRIMARY',
      institution: '',
      fieldOfStudy: '',
      yearsCompleted: '',
      skills: [],
      languages: [],
      professionalCertifications: []
    },

    // E. Ushiriki wa Huduma
    churchServices: {
      roles: [],
      volunteering: []
    },

    // F. Ahadi yako kwa Bwana
    pledges: {
      buildingPledgeAmount: 0,
      buildingPledgeDescription: '',
      annualCommitmentAmount: 0,
      annualCommitmentDescription: '',
      otherPledges: []
    },

    // Card info (auto-generated)
    cardInfo: {
      cardNumber: '',
      cardIssueDate: new Date().toISOString().split('T')[0]
    },

    // Membership info
    membershipInfo: {
      communityName: '',
      dateOfRegistration: new Date().toISOString().split('T')[0],
      status: 'ACTIVE'
    }
  });

  const [dependentInput, setDependentInput] = useState({ name: '', relationship: '', age: '' });
  const [skillInput, setSkillInput] = useState('');
  const [languageInput, setLanguageInput] = useState('');

  const handleInputChange = (section, field, value) => {
    if (section.includes('.')) {
      const [parent, child] = section.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: { ...prev[parent][child], [field]: value }
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }));
    }
  };

  const generateCardNumber = () => {
    const cardNum = Math.random().toString().slice(2, 10);
    setFormData(prev => ({
      ...prev,
      cardInfo: { ...prev.cardInfo, cardNumber: cardNum }
    }));
    setNewCardNumber(cardNum);
  };

  const handleAddDependent = () => {
    if (dependentInput.name && dependentInput.relationship) {
      setFormData(prev => ({
        ...prev,
        dependents: [...prev.dependents, { ...dependentInput }]
      }));
      setDependentInput({ name: '', relationship: '', age: '' });
      toast.success('Mtegemezi ameongezwa');
    }
  };

  const handleRemoveDependent = (index) => {
    setFormData(prev => ({
      ...prev,
      dependents: prev.dependents.filter((_, i) => i !== index)
    }));
  };

  const handleAddSkill = () => {
    if (skillInput.trim()) {
      setFormData(prev => ({
        ...prev,
        education: {
          ...prev.education,
          skills: [...prev.education.skills, skillInput]
        }
      }));
      setSkillInput('');
    }
  };

  const handleAddLanguage = () => {
    if (languageInput.trim()) {
      setFormData(prev => ({
        ...prev,
        education: {
          ...prev.education,
          languages: [...prev.education.languages, languageInput]
        }
      }));
      setLanguageInput('');
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          personalInfo: {
            ...prev.personalInfo,
            profileImage: reader.result
          }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateStep = () => {
    if (currentStep === 1) {
      const { firstName, lastName, gender, dateOfBirth } = formData.personalInfo;
      if (!firstName || !lastName || !gender || !dateOfBirth) {
        toast.error('Tafadhali jaza taarifa zote za kibinafsi');
        return false;
      }
    } else if (currentStep === 3) {
      const { primaryPhone, email } = formData.contact;
      if (!primaryPhone || !email) {
        toast.error('Simu na barua pepe ni muhimu');
        return false;
      }
    } else if (currentStep === 6) {
      if (!formData.membershipInfo.communityName) {
        toast.error('Tafadhali chagua jamii ya kanisa');
        return false;
      }
      if (!formData.cardInfo.cardNumber) {
        toast.error('Tafadhali jaza namba ya kadi');
        return false;
      }
    }
    return true;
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
      const response = await fetch('/api/members', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('church_token')}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Hitilafu ya kusajili mwanachama');
      }

      const result = await response.json();
      setNewMemberId(result.data._id);
      setNewCardNumber(formData.cardInfo.cardNumber);
      
      toast.success(`${formData.personalInfo.firstName} amesajiliwa kikamilifu!`);
      setRegistrationSuccess(true);

    } catch (error) {
      toast.error(error.message || 'Hitilafu katika usajili');
    } finally {
      setLoading(false);
    }
  };

  if (registrationSuccess) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Usajili Umekamilika! ✅</h1>
            <p className="text-gray-600">Mwanachama mpya amesajiliwa kikamilifu kwenye mfumo</p>
          </div>
          <Button onClick={() => navigate('/members')}>
            Rudi kwenye Orodha
          </Button>
        </div>

        <Card className="text-center">
          <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Hongera!</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Mwanachama <strong>{formData.personalInfo.firstName} {formData.personalInfo.lastName}</strong> 
            amesajiliwa kikamilifu katika mfumo wa kanisa.
          </p>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 mb-8 border-2 border-blue-300">
            <p className="text-sm text-gray-600 mb-3 uppercase font-semibold">Taarifa ya Kujaza</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-gray-500 mb-1">Namba ya Mwanachama</p>
                <p className="text-2xl font-bold text-blue-600 font-mono">{newMemberId}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Namba ya Kadi</p>
                <p className="text-2xl font-bold text-purple-600 font-mono">{newCardNumber}</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded mb-8">
            <h3 className="font-semibold text-gray-800 mb-3">Taarifa Muhimu:</h3>
            <ul className="text-sm text-gray-700 space-y-2 text-left">
              <li>✓ Namba ya Kadi ndiyo utakayotumia pamoja na nenosiri kuingia kwenye dashboard yako</li>
              <li>✓ Andika namba hii kwa salama - hii ni identifier yako ya kipekee</li>
              <li>✓ Taarifa zako zimeandikwa kwa usalama katika mfumo wa kanisa</li>
              <li>✓ Unaweza kuanza kuweza kufuatilia michango na ahadi zako</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button onClick={() => navigate(`/member/${newMemberId}`)} className="bg-blue-600">
              Tazama Profaili
            </Button>
            <Button onClick={() => navigate('/dashboard/MSHARIKA')} className="bg-green-600">
              Kwenye Dashboard
            </Button>
            <Button 
              onClick={() => {
                setRegistrationSuccess(false);
                setFormData({
                  personalInfo: { firstName: '', lastName: '', gender: '', dateOfBirth: '', profileImage: null },
                  dependents: [],
                  contact: { primaryPhone: '', secondaryPhone: '', email: '', physicalAddress: {}, emergencyContact: {} },
                  education: { level: 'PRIMARY', institution: '', fieldOfStudy: '', yearsCompleted: '', skills: [], languages: [], professionalCertifications: [] },
                  churchServices: { roles: [], volunteering: [] },
                  pledges: { buildingPledgeAmount: 0, buildingPledgeDescription: '', annualCommitmentAmount: 0, annualCommitmentDescription: '', otherPledges: [] },
                  cardInfo: { cardNumber: '', cardIssueDate: new Date().toISOString().split('T')[0] },
                  membershipInfo: { communityName: '', dateOfRegistration: new Date().toISOString().split('T')[0], status: 'ACTIVE' }
                });
                setCurrentStep(1);
              }}
              variant="outline"
            >
              Sajili Mwingine
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const stepTitles = [
    'A. Taarifa Binafsi',
    'B. Wategemezi',
    'C. Mawasiliano',
    'D. Elimu & Ujuzi',
    'E. Huduma za Kanisa',
    'F. Ahadi & Usajili'
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Sajili Mwanachama Mpya</h1>
          <p className="text-gray-600 mt-1">Hatua {currentStep} ya {totalSteps}: {stepTitles[currentStep - 1]}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <Card className="mb-6">
        <div className="flex items-center gap-2">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <div key={index} className="flex items-center flex-1">
              <div 
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                  index + 1 <= currentStep 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {index + 1}
              </div>
              {index < totalSteps - 1 && (
                <div 
                  className={`flex-1 h-1 mx-2 transition-colors ${
                    index + 1 < currentStep ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gray-300'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-3 text-xs">
          {stepTitles.map((title, idx) => (
            <span key={idx} className={idx + 1 <= currentStep ? 'text-blue-600 font-semibold' : 'text-gray-500'}>
              {title.split('.')[0]}
            </span>
          ))}
        </div>
      </Card>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Taarifa Binafsi */}
        {currentStep === 1 && (
          <Card title="A. Taarifa Binafsi za Mwanachama">
            <div className="space-y-6">
              {/* Profile Image */}
              <div className="flex justify-center mb-6">
                <label className="cursor-pointer">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center border-4 border-dashed border-blue-300 hover:border-blue-500 transition">
                    {formData.personalInfo.profileImage ? (
                      <img 
                        src={formData.personalInfo.profileImage} 
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <div className="text-center">
                        <Upload className="h-8 w-8 text-blue-400 mx-auto mb-2" />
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
                  label="Jina la Kwanza *"
                  type="text"
                  value={formData.personalInfo.firstName}
                  onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
                  required
                />
                <Input
                  label="Jina la Ukoo *"
                  type="text"
                  value={formData.personalInfo.lastName}
                  onChange={(e) => handleInputChange('personalInfo', 'lastName', e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Jinsia *</label>
                  <select
                    value={formData.personalInfo.gender}
                    onChange={(e) => handleInputChange('personalInfo', 'gender', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Chagua Jinsia</option>
                    <option value="MALE">Mwanaume</option>
                    <option value="FEMALE">Mwanamke</option>
                  </select>
                </div>
                <Input
                  label="Tarehe ya Kuzaliwa *"
                  type="date"
                  value={formData.personalInfo.dateOfBirth}
                  onChange={(e) => handleInputChange('personalInfo', 'dateOfBirth', e.target.value)}
                  required
                />
              </div>
            </div>
          </Card>
        )}

        {/* Step 2: Wategemezi */}
        {currentStep === 2 && (
          <Card title="B. Wategemezi (Waumin wanaokutegemea wasio na bahasha)">
            <div className="space-y-6">
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  Orodhesha waumin au watoto wanaokutegemea kwa ajili ya kusaidika kwa fedha au huduma nyingine
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Jina la Mtegemezi"
                    type="text"
                    value={dependentInput.name}
                    onChange={(e) => setDependentInput({...dependentInput, name: e.target.value})}
                    placeholder="Jina kamili"
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mahusiano</label>
                    <select
                      value={dependentInput.relationship}
                      onChange={(e) => setDependentInput({...dependentInput, relationship: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Chagua</option>
                      <option value="CHILD">Mtoto</option>
                      <option value="PARENT">Mzazi</option>
                      <option value="SIBLING">Kaka/Dada</option>
                      <option value="GRANDCHILD">Mjukuu</option>
                      <option value="OTHER">Nyingine</option>
                    </select>
                  </div>
                  <Input
                    label="Umri"
                    type="number"
                    value={dependentInput.age}
                    onChange={(e) => setDependentInput({...dependentInput, age: e.target.value})}
                    placeholder="Umri"
                  />
                </div>

                <Button 
                  onClick={handleAddDependent}
                  type="button"
                  variant="outline"
                  className="w-full"
                >
                  + Ongeza Mtegemezi
                </Button>
              </div>

              {formData.dependents.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800">Wategemezi Walioongezwa</h3>
                  {formData.dependents.map((dep, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-gray-100 rounded-lg">
                      <div>
                        <p className="font-medium">{dep.name}</p>
                        <p className="text-sm text-gray-600">{dep.relationship} • Umri: {dep.age}</p>
                      </div>
                      <button
                        onClick={() => handleRemoveDependent(idx)}
                        className="text-red-600 hover:text-red-800 font-bold"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Step 3: Mawasiliano */}
        {currentStep === 3 && (
          <Card title="C. Mawasiliano ya Mwanachama">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Simu Kuu *"
                  type="tel"
                  value={formData.contact.primaryPhone}
                  onChange={(e) => handleInputChange('contact', 'primaryPhone', e.target.value)}
                  required
                />
                <Input
                  label="Simu Nyingine"
                  type="tel"
                  value={formData.contact.secondaryPhone}
                  onChange={(e) => handleInputChange('contact', 'secondaryPhone', e.target.value)}
                />
              </div>

              <Input
                label="Barua Pepe *"
                type="email"
                value={formData.contact.email}
                onChange={(e) => handleInputChange('contact', 'email', e.target.value)}
                required
              />

              <div>
                <h3 className="font-semibold text-gray-800 mb-4">Anwani ya Makazi</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Barabara"
                    type="text"
                    value={formData.contact.physicalAddress.street}
                    onChange={(e) => handleInputChange('contact', 'street', e.target.value)}
                  />
                  <Input
                    label="Ward"
                    type="text"
                    value={formData.contact.physicalAddress.ward}
                    onChange={(e) => handleInputChange('contact', 'ward', e.target.value)}
                  />
                  <Input
                    label="Wilaya"
                    type="text"
                    value={formData.contact.physicalAddress.district}
                    onChange={(e) => handleInputChange('contact', 'district', e.target.value)}
                  />
                  <Input
                    label="Mkoa"
                    type="text"
                    value={formData.contact.physicalAddress.region}
                    onChange={(e) => handleInputChange('contact', 'region', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-4">Mawasiliano ya Dharura</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Jina"
                    type="text"
                    value={formData.contact.emergencyContact.name}
                    onChange={(e) => handleInputChange('contact', 'emergencyName', e.target.value)}
                  />
                  <Input
                    label="Simu"
                    type="tel"
                    value={formData.contact.emergencyContact.phone}
                    onChange={(e) => handleInputChange('contact', 'emergencyPhone', e.target.value)}
                  />
                  <Input
                    label="Mahusiano"
                    type="text"
                    value={formData.contact.emergencyContact.relationship}
                    onChange={(e) => handleInputChange('contact', 'emergencyRelationship', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Step 4: Elimu na Ujuzi */}
        {currentStep === 4 && (
          <Card title="D. Elimu na Ujuzi wa Mwanachama">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kiwango cha Elimu</label>
                  <select
                    value={formData.education.level}
                    onChange={(e) => handleInputChange('education', 'level', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="PRIMARY">Elimu ya Msingi</option>
                    <option value="SECONDARY">Elimu ya Sekondari</option>
                    <option value="TERTIARY">Elimu ya Juu (Diploma)</option>
                    <option value="UNIVERSITY">Elimu ya Chuo Kikuu</option>
                    <option value="OTHER">Nyingine</option>
                  </select>
                </div>
                <Input
                  label="Miaka Iliyokamilika"
                  type="number"
                  value={formData.education.yearsCompleted}
                  onChange={(e) => handleInputChange('education', 'yearsCompleted', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Jina la Taasisi"
                  type="text"
                  value={formData.education.institution}
                  onChange={(e) => handleInputChange('education', 'institution', e.target.value)}
                  placeholder="Shule, chuo, au taasisi"
                />
                <Input
                  label="Sehemu ya Masomo"
                  type="text"
                  value={formData.education.fieldOfStudy}
                  onChange={(e) => handleInputChange('education', 'fieldOfStudy', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Ujuzi</label>
                <div className="flex gap-2 mb-3">
                  <Input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="Ingiza ujuzi (mfano: Kukamatia, Kutengeneza...)"
                    className="flex-1"
                  />
                  <Button 
                    onClick={handleAddSkill}
                    type="button"
                    className="px-4"
                  >
                    +
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.education.skills.map((skill, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {skill}
                      <button
                        onClick={() => setFormData(prev => ({
                          ...prev,
                          education: {
                            ...prev.education,
                            skills: prev.education.skills.filter((_, i) => i !== idx)
                          }
                        }))}
                        className="cursor-pointer"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Lugha za Kusema</label>
                <div className="flex gap-2 mb-3">
                  <Input
                    type="text"
                    value={languageInput}
                    onChange={(e) => setLanguageInput(e.target.value)}
                    placeholder="Ingiza lugha (mfano: Kiswahili, Kingereza...)"
                    className="flex-1"
                  />
                  <Button 
                    onClick={handleAddLanguage}
                    type="button"
                    className="px-4"
                  >
                    +
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.education.languages.map((lang, idx) => (
                    <span key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {lang}
                      <button
                        onClick={() => setFormData(prev => ({
                          ...prev,
                          education: {
                            ...prev.education,
                            languages: prev.education.languages.filter((_, i) => i !== idx)
                          }
                        }))}
                        className="cursor-pointer"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Step 5: Ushiriki wa Huduma */}
        {currentStep === 5 && (
          <Card title="E. Ushiriki wa Huduma Kanisani">
            <div className="space-y-6">
              <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                <h3 className="font-semibold text-gray-800 mb-3">Enezoni Jukumu na Huduma Zako Katika Kanisa</h3>
                <p className="text-sm text-gray-700">
                  Tunataka kujua jinsi unavyoweza kusambaza wakati wako na talanta zako kwa kanisa.
                  Hii itasaidia viongozi kugundua uhalifu umakini.
                </p>
              </div>

              <div>
                <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" className="rounded" />
                  <div>
                    <p className="font-medium">Nitakamata kwa ukumbi wa maombi</p>
                    <p className="text-sm text-gray-600">Kusanidi na kutumia kwa ibada</p>
                  </div>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" className="rounded" />
                  <div>
                    <p className="font-medium">Nitakamata kwa kikundi cha watoto</p>
                    <p className="text-sm text-gray-600">Kusaidia kufundisha na kuzalisha watoto</p>
                  </div>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" className="rounded" />
                  <div>
                    <p className="font-medium">Nitakamata kwenye huduma za jamii</p>
                    <p className="text-sm text-gray-600">Kusaidia waumin wasiozaa na familia</p>
                  </div>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" className="rounded" />
                  <div>
                    <p className="font-medium">Nitakamata kwenye utoaji nguvu</p>
                    <p className="text-sm text-gray-600">Kusambaza karibu na jamii wajinga</p>
                  </div>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" className="rounded" />
                  <div>
                    <p className="font-medium">Nitakamata kwenye huduma za njani</p>
                    <p className="text-sm text-gray-600">Kusahau mahitaji ya wajinga</p>
                  </div>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" className="rounded" />
                  <div>
                    <p className="font-medium">Nitakamata kwenye uongozi</p>
                    <p className="text-sm text-gray-600">Kusambaza kazi ya uongozi katika kanisa</p>
                  </div>
                </label>
              </div>
            </div>
          </Card>
        )}

        {/* Step 6: Ahadi & Usajili */}
        {currentStep === 6 && (
          <Card title="F. Ahadi Yako kwa Bwana & Usajili">
            <div className="space-y-6">
              {/* Pledges Section */}
              <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                <h3 className="font-semibold text-gray-800 mb-3">Ahadi Yako kwa Bwana Kwa Mwaka Ujao</h3>
                <p className="text-sm text-gray-700">
                  Orodhesha ahadi zako kwa ajili ya malipo ya kwita au huduma mbalimbali za kanisa
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Ahadi ya Jengo (TZS)"
                  type="number"
                  value={formData.pledges.buildingPledgeAmount}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    pledges: {
                      ...prev.pledges,
                      buildingPledgeAmount: parseFloat(e.target.value) || 0
                    }
                  }))}
                  placeholder="0"
                />
                <Input
                  label="Maelezo"
                  type="text"
                  value={formData.pledges.buildingPledgeDescription}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    pledges: {
                      ...prev.pledges,
                      buildingPledgeDescription: e.target.value
                    }
                  }))}
                  placeholder="Maelezo ya ahadi"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Ahadi ya Huduma za Mwaka (TZS)"
                  type="number"
                  value={formData.pledges.annualCommitmentAmount}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    pledges: {
                      ...prev.pledges,
                      annualCommitmentAmount: parseFloat(e.target.value) || 0
                    }
                  }))}
                  placeholder="0"
                />
                <Input
                  label="Maelezo"
                  type="text"
                  value={formData.pledges.annualCommitmentDescription}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    pledges: {
                      ...prev.pledges,
                      annualCommitmentDescription: e.target.value
                    }
                  }))}
                  placeholder="Maelezo ya ahadi"
                />
              </div>

              {/* Membership Section */}
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <h3 className="font-semibold text-gray-800 mb-4">Usajili wa Kanisa</h3>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Jamii ya Kanisa *</label>
                  <select
                    value={formData.membershipInfo.communityName}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      membershipInfo: {
                        ...prev.membershipInfo,
                        communityName: e.target.value
                      }
                    }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Chagua Jamii</option>
                    <option value="Kipunguni A">Kipunguni A</option>
                    <option value="Kipunguni B">Kipunguni B</option>
                    <option value="Kipunguni C">Kipunguni C</option>
                  </select>
                </div>
              </div>

              {/* Card Generation Section */}
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-300">
                <h3 className="font-semibold text-gray-800 mb-4">🎫 Namba ya Kadi - Identifier Yako</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Namba ya kadi ndiyo utakayotumia kwa karata na password kuingia kwenye dashboard yako
                </p>

                {!formData.cardInfo.cardNumber ? (
                  <Button 
                    onClick={generateCardNumber}
                    type="button"
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    ✨ Juzza Namba ya Kadi
                  </Button>
                ) : (
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Namba Yako ya Kadi</p>
                    <p className="text-4xl font-bold font-mono text-green-600 tracking-widest mb-3">
                      {formData.cardInfo.cardNumber}
                    </p>
                    <p className="text-xs text-gray-500 mb-3">Kamatia namba hii kwa usalama!</p>
                    <Button 
                      onClick={generateCardNumber}
                      type="button"
                      variant="outline"
                      className="w-full"
                    >
                      Juzza Namba Nyingine
                    </Button>
                  </div>
                )}

                <div className="mt-4 p-3 bg-white rounded-lg">
                  <p className="text-xs text-gray-600">
                    ℹ️ Utahitaji namba hii na password ili kuingia kwenye dashboard yako. Andika kwa salama!
                  </p>
                </div>
              </div>

              {/* Final Confirmation */}
              <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-yellow-900 mb-1">Kumbuka Kabla ya Kumalizia</h4>
                    <ul className="text-sm text-yellow-800 space-y-1">
                      <li>✓ Taarifa zako ziko sahihi</li>
                      <li>✓ Umakundi namba yako ya kadi</li>
                      <li>✓ Unakubali sera za kanisa</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Navigation Buttons */}
        <Card className="mt-6">
          <div className="flex justify-between items-center gap-4">
            <Button
              onClick={handlePreviousStep}
              type="button"
              variant="outline"
              disabled={currentStep === 1}
              className="flex items-center gap-2"
            >
              ← Nyuma
            </Button>
            
            <div className="text-sm text-gray-600">
              Hatua {currentStep} ya {totalSteps}
            </div>
            
            {currentStep < totalSteps ? (
              <Button
                onClick={handleNextStep}
                type="button"
                className="flex items-center gap-2"
              >
                Mbele →
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 flex items-center gap-2"
              >
                {loading ? '⏳ Inaandika...' : '✓ Kumalizia Usajili'}
              </Button>
            )}
          </div>
        </Card>
      </form>
    </div>
  );
};

export default ComprehensiveRegistration;
