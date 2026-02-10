import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, CheckCircle, Upload, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';

const RegistrationComplete = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [newMemberId, setNewMemberId] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;
  
  const [formData, setFormData] = useState({
    // A. Personal Information
    personalInfo: {
      firstName: '',
      lastName: '',
      gender: '',
      dateOfBirth: '',
      profileImage: null
    },

    // B. Dependents (Wategemezi)
    dependents: [],

    // C. Contact Information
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

    // D. Education & Skills
    education: {
      level: '',
      institution: '',
      fieldOfStudy: '',
      yearsCompleted: 0,
      skills: [],
      languages: [],
      professionalCertifications: []
    },

    // E. Church Service Participation
    churchServices: {
      roles: [],
      volunteering: [],
      attendancePercentage: 0
    },

    // F. Annual Pledges (Ahadi kwa Mwaka)
    annualPledges: {
      monthlyPledge: 0,
      specialPledges: [],
      totalAnnualPledge: 0
    },

    // Membership & Card Info
    membershipInfo: {
      communityName: '',
      dateOfRegistration: new Date().toISOString().split('T')[0]
    },

    cardInfo: {
      cardNumber: '',
      cardExpiryDate: ''
    },

    // Spiritual Status
    spiritualStatus: {
      isBaptized: false,
      baptismDate: '',
      isConfirmed: false,
      confirmationDate: ''
    },

    familyInfo: {
      maritalStatus: 'NOT_SPECIFIED',
      spouseName: '',
      numberOfChildren: 0
    }
  });

  // Add dependent
  const addDependent = () => {
    setFormData(prev => ({
      ...prev,
      dependents: [...prev.dependents, { name: '', relationship: '', age: '', education: '' }]
    }));
  };

  const removeDependent = (index) => {
    setFormData(prev => ({
      ...prev,
      dependents: prev.dependents.filter((_, i) => i !== index)
    }));
  };

  const updateDependent = (index, field, value) => {
    setFormData(prev => {
      const updated = [...prev.dependents];
      updated[index][field] = value;
      return { ...prev, dependents: updated };
    });
  };

  // Add skill
  const addSkill = () => {
    setFormData(prev => ({
      ...prev,
      education: {
        ...prev.education,
        skills: [...prev.education.skills, '']
      }
    }));
  };

  const removeSkill = (index) => {
    setFormData(prev => ({
      ...prev,
      education: {
        ...prev.education,
        skills: prev.education.skills.filter((_, i) => i !== index)
      }
    }));
  };

  // Generate card number
  const generateCardNumber = () => {
    const cardNum = Math.random().toString().slice(2, 10);
    setFormData(prev => ({
      ...prev,
      cardInfo: { ...prev.cardInfo, cardNumber: cardNum }
    }));
    toast.success('Namba ya kadi imeundwa');
  };

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleNestedChange = (section, subsection, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [subsection]: {
          ...prev[section][subsection],
          [field]: value
        }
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
      const { firstName, lastName, dateOfBirth } = formData.personalInfo;
      if (!firstName || !lastName || !dateOfBirth) {
        toast.error('Tafadhali jaza jina na tarehe ya kuzaliwa');
        return false;
      }
    } else if (currentStep === 3) {
      const { primaryPhone } = formData.contact;
      if (!primaryPhone) {
        toast.error('Tafadhali weka namba ya simu');
        return false;
      }
    } else if (currentStep === 5) {
      if (!formData.membershipInfo.communityName) {
        toast.error('Tafadhali chagua jamii');
        return false;
      }
    } else if (currentStep === 6) {
      if (!formData.cardInfo.cardNumber) {
        toast.error('Tafadhali harakisha namba ya kadi');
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
          <h1 className="text-2xl font-bold text-gray-800">Usajili Umekamilika!</h1>
          <Button onClick={() => navigate('/members')}>
            Rudi kwenye Dashboard
          </Button>
        </div>

        <Card className="text-center">
          <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Hongera!</h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8 mb-6 border-2 border-blue-200">
            <p className="text-gray-600 mb-3">Namba ya Kadi Yako</p>
            <p className="text-4xl font-bold text-blue-600 font-mono">{formData.cardInfo.cardNumber}</p>
            <p className="text-sm text-gray-500 mt-3">Tumia kadi hii na nenosiri kuingia kwenye dashboard</p>
          </div>

          <div className="space-y-3 mb-6">
            <div className="p-3 bg-gray-50 rounded">
              <p className="text-sm text-gray-600">Jina la Mkutano</p>
              <p className="font-bold">{formData.personalInfo.firstName} {formData.personalInfo.lastName}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <p className="text-sm text-gray-600">Jamii ya Kanisa</p>
              <p className="font-bold">{formData.membershipInfo.communityName}</p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const steps = [
    { number: 1, title: 'Taarifa Binafsi', icon: '👤' },
    { number: 2, title: 'Wategemezi', icon: '👨‍👩‍👧' },
    { number: 3, title: 'Mawasiliano', icon: '☎️' },
    { number: 4, title: 'Elimu & Ujuzi', icon: '🎓' },
    { number: 5, title: 'Huduma Kanisani', icon: '⛪' },
    { number: 6, title: 'Ahadi & Kadi', icon: '💳' }
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Usajili Kamili wa Mwanachama</h1>
          <p className="text-gray-600 mt-1">Hatua {currentStep} ya {totalSteps}</p>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="mb-8 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {steps.map((step) => (
            <div key={step.number} className="flex items-center">
              <button
                onClick={() => currentStep >= step.number && setCurrentStep(step.number)}
                className={`flex flex-col items-center gap-2 px-4 py-3 rounded-lg transition ${
                  currentStep === step.number
                    ? 'bg-blue-600 text-white shadow-lg'
                    : currentStep > step.number
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                <span className="text-xl">{step.icon}</span>
                <span className="text-xs font-bold">{step.number}</span>
                <span className="text-xs text-center">{step.title}</span>
              </button>
              {step.number < totalSteps && (
                <div className={`w-8 h-1 mx-1 ${
                  currentStep > step.number ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Personal Information */}
        {currentStep === 1 && (
          <Card title="A. Taarifa Binafsi za Mwanachama" className="space-y-6">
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
                label="Jina la Kwanza *"
                value={formData.personalInfo.firstName}
                onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
                required
              />
              <Input
                label="Jina la Ukoo *"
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
                  <option value="">Chagua</option>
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

            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium mb-3">Hadhi ya Kiroho</h3>
              <div className="space-y-3">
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  value={formData.familyInfo.spouseName}
                  onChange={(e) => handleInputChange('familyInfo', 'spouseName', e.target.value)}
                />
              )}
            </div>

            <Input
              label="Idadi ya Watoto"
              type="number"
              value={formData.familyInfo.numberOfChildren}
              onChange={(e) => handleInputChange('familyInfo', 'numberOfChildren', parseInt(e.target.value) || 0)}
              min="0"
            />
          </Card>
        )}

        {/* Step 2: Dependents */}
        {currentStep === 2 && (
          <Card title="B. Wategemezi (Familia Inayokutegemea Wasio na Bahasha)">
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  Orodha ndugu, watoto au jamaa wanaokutegemea wasio na kazi/pesa zao za ziada
                </p>
              </div>

              {formData.dependents.map((dependent, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-medium">Mtegemeaji {index + 1}</h4>
                    <button
                      type="button"
                      onClick={() => removeDependent(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <Input
                    label="Jina"
                    value={dependent.name}
                    onChange={(e) => updateDependent(index, 'name', e.target.value)}
                    required
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Uhusiano</label>
                      <select
                        value={dependent.relationship || ''}
                        onChange={(e) => updateDependent(index, 'relationship', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      >
                        <option value="">Chagua</option>
                        <option value="CHILD">Mtoto</option>
                        <option value="PARENT">Mzazi</option>
                        <option value="SIBLING">Kaka/Dada</option>
                        <option value="GRANDCHILD">Mjukuu</option>
                        <option value="OTHER">Mwingine</option>
                      </select>
                    </div>
                    <Input
                      label="Umri"
                      type="number"
                      value={dependent.age || ''}
                      onChange={(e) => updateDependent(index, 'age', parseInt(e.target.value) || '')}
                    />
                  </div>

                  <Input
                    label="Elimu/Kazi"
                    value={dependent.education || ''}
                    onChange={(e) => updateDependent(index, 'education', e.target.value)}
                    placeholder="Mst. sekondari, chuo kikuu, etc."
                  />
                </div>
              ))}

              <Button
                type="button"
                onClick={addDependent}
                variant="outline"
                className="w-full flex items-center justify-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Ongeza Mtegemeaji
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Contact Information */}
        {currentStep === 3 && (
          <Card title="C. Mawasiliano ya Mwanachama">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Namba ya Simu Kuu *"
                  type="tel"
                  value={formData.contact.primaryPhone}
                  onChange={(e) => handleNestedChange('contact', 'primaryPhone', '', e.target.value)}
                  required
                />
                <Input
                  label="Namba ya Simu Ya Pili"
                  type="tel"
                  value={formData.contact.secondaryPhone}
                  onChange={(e) => handleNestedChange('contact', 'secondaryPhone', '', e.target.value)}
                />
              </div>

              <Input
                label="Barua Pepe"
                type="email"
                value={formData.contact.email}
                onChange={(e) => handleNestedChange('contact', 'email', '', e.target.value)}
              />

              <div className="p-4 bg-blue-50 rounded-lg space-y-3">
                <h4 className="font-medium">Anwani ya Kimwili</h4>
                <Input
                  label="Barabara"
                  value={formData.contact.physicalAddress.street}
                  onChange={(e) => handleNestedChange('contact', 'physicalAddress', 'street', e.target.value)}
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Ward"
                    value={formData.contact.physicalAddress.ward}
                    onChange={(e) => handleNestedChange('contact', 'physicalAddress', 'ward', e.target.value)}
                  />
                  <Input
                    label="Wilaya"
                    value={formData.contact.physicalAddress.district}
                    onChange={(e) => handleNestedChange('contact', 'physicalAddress', 'district', e.target.value)}
                  />
                  <Input
                    label="Mkoa"
                    value={formData.contact.physicalAddress.region}
                    onChange={(e) => handleNestedChange('contact', 'physicalAddress', 'region', e.target.value)}
                  />
                </div>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg space-y-3">
                <h4 className="font-medium">Mawasiliano ya Dharura</h4>
                <Input
                  label="Jina"
                  value={formData.contact.emergencyContact.name}
                  onChange={(e) => handleNestedChange('contact', 'emergencyContact', 'name', e.target.value)}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Namba ya Simu"
                    type="tel"
                    value={formData.contact.emergencyContact.phone}
                    onChange={(e) => handleNestedChange('contact', 'emergencyContact', 'phone', e.target.value)}
                  />
                  <Input
                    label="Uhusiano"
                    value={formData.contact.emergencyContact.relationship}
                    onChange={(e) => handleNestedChange('contact', 'emergencyContact', 'relationship', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Step 4: Education & Skills */}
        {currentStep === 4 && (
          <Card title="D. Elimu na Ujuzi wa Mwanachama">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kiwango cha Elimu</label>
                  <select
                    value={formData.education.level}
                    onChange={(e) => handleInputChange('education', 'level', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="">Chagua</option>
                    <option value="PRIMARY">Msingi</option>
                    <option value="SECONDARY">Sekondari</option>
                    <option value="TERTIARY">Chuo Kikuu Cha Msingi</option>
                    <option value="UNIVERSITY">Chuo Kikuu</option>
                    <option value="OTHER">Mwingine</option>
                  </select>
                </div>
                <Input
                  label="Taasisi"
                  value={formData.education.institution}
                  onChange={(e) => handleInputChange('education', 'institution', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Sehemu ya Ujuzi"
                  value={formData.education.fieldOfStudy}
                  onChange={(e) => handleInputChange('education', 'fieldOfStudy', e.target.value)}
                />
                <Input
                  label="Miaka Imekamilika"
                  type="number"
                  value={formData.education.yearsCompleted}
                  onChange={(e) => handleInputChange('education', 'yearsCompleted', parseInt(e.target.value) || 0)}
                  min="0"
                />
              </div>

              <div className="p-4 bg-green-50 rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Ujuzi na Kazi</h4>
                  <button
                    type="button"
                    onClick={addSkill}
                    className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    <Plus className="h-4 w-4" /> Ongeza
                  </button>
                </div>
                
                {formData.education.skills.map((skill, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={skill}
                      onChange={(e) => {
                        const updated = [...formData.education.skills];
                        updated[index] = e.target.value;
                        handleInputChange('education', 'skills', updated);
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded"
                      placeholder="Mfano: Kuleta, Ujenzi, nk."
                    />
                    <button
                      type="button"
                      onClick={() => removeSkill(index)}
                      className="text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <Input
                label="Lugha Unazozungumza"
                value={formData.education.languages.join(', ')}
                onChange={(e) => handleInputChange('education', 'languages', e.target.value.split(', '))}
                placeholder="Kiswahili, Kingereza, nk. (Andika kwa kutenganisha kwa koma)"
              />

              <Input
                label="Vyeti vya Kazi"
                value={formData.education.professionalCertifications.join(', ')}
                onChange={(e) => handleInputChange('education', 'professionalCertifications', e.target.value.split(', '))}
                placeholder="Vyeti halisi unavyo miliki (Andika kwa kutenganisha kwa koma)"
              />
            </div>
          </Card>
        )}

        {/* Step 5: Church Services */}
        {currentStep === 5 && (
          <Card title="E. Ushiriki wa Huduma Kanisani">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jamii ya Kanisa *</label>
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
                label="Asilimia ya Kuhudhuria %"
                type="number"
                value={formData.churchServices.attendancePercentage}
                onChange={(e) => handleInputChange('churchServices', 'attendancePercentage', parseInt(e.target.value) || 0)}
                min="0"
                max="100"
              />

              <div className="p-4 bg-purple-50 rounded-lg space-y-3">
                <h4 className="font-medium">Wajibu Unayotaka Kucheza</h4>
                <div className="space-y-2">
                  {['Mwimaji', 'Mwamuzi', 'Mwalimu Wanatoto', 'Mwalimu Ukumbi', 'Msambazi', 'Mume wa Kanisa', 'Mwandishi', 'Msaidizi'].map(role => (
                    <label key={role} className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData(prev => ({
                              ...prev,
                              churchServices: {
                                ...prev.churchServices,
                                roles: [...prev.churchServices.roles, { role, isActive: true }]
                              }
                            }));
                          }
                        }}
                      />
                      <span className="ml-2 text-sm">{role}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-indigo-50 rounded-lg space-y-3">
                <h4 className="font-medium">Huduma Nchi Utakayotaka Kusaida</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Aina ya Huduma</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded">
                      <option>Chagua Huduma</option>
                      <option>Kusafisha Kanisa</option>
                      <option>Kusaada Maskini</option>
                      <option>Kutengeneza Jengo</option>
                      <option>Elimu</option>
                    </select>
                  </div>
                  <Input
                    label="Saa Kwa Mwezi"
                    type="number"
                    min="0"
                    placeholder="Saa unazoweza kusaida"
                  />
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Step 6: Pledges & Card */}
        {currentStep === 6 && (
          <Card title="F. Ahadi Yako kwa Bwana kwa Mwaka & Namba ya Kadi">
            <div className="space-y-6">
              <div className="p-4 bg-green-50 rounded-lg space-y-4">
                <h4 className="font-medium">Ahadi ya Kila Mwezi</h4>
                <Input
                  label="Kiasi cha Ahadi Kila Mwezi (TZS)"
                  type="number"
                  value={formData.annualPledges.monthlyPledge}
                  onChange={(e) => handleInputChange('annualPledges', 'monthlyPledge', parseFloat(e.target.value) || 0)}
                  min="0"
                  placeholder="Mfano: 50000"
                />
                <div className="text-sm text-gray-600 p-2 bg-white rounded">
                  <strong>Jumla Kwa Mwaka:</strong> TZS {(formData.annualPledges.monthlyPledge * 12).toLocaleString()}
                </div>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg space-y-3">
                <h4 className="font-medium">Ahadi Maalum</h4>
                <div className="text-sm text-gray-600 mb-3">Ahadi za ziada (Jengo, Bajeti, nk.)</div>
                <div className="space-y-2">
                  {[
                    { name: 'Jengo', desc: 'Kujenga Kanisa' },
                    { name: 'Matoleo', desc: 'Malipo ya Matoleo (Kadi zote)' },
                    { name: 'Elimu', desc: 'Kusaada Elimu' },
                    { name: 'Maskini', desc: 'Kusaada Maskini' }
                  ].map(pledge => (
                    <label key={pledge.name} className="flex items-center">
                      <input type="checkbox" className="rounded" />
                      <span className="ml-2 text-sm">{pledge.name} - {pledge.desc}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg space-y-4 border-2 border-blue-200">
                <h4 className="font-bold text-lg">💳 Namba ya Kadi Yako</h4>
                <p className="text-sm text-gray-700">
                  Kadi hii ni kitambulisho chako cha kipekee. Utaitumia pamoja na nenosiri kuingia kwenye dashboard
                </p>
                
                <div className="flex gap-2">
                  <div className="flex-1">
                    <div className="text-sm text-gray-600 mb-1">Namba ya Kadi:</div>
                    <div className="p-3 bg-white border-2 border-gray-300 rounded font-mono text-xl font-bold text-blue-600 text-center">
                      {formData.cardInfo.cardNumber || '------'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={generateCardNumber}
                    className="self-end px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Harakisha Kadi
                  </button>
                </div>

                <Input
                  label="Tarehe ya Mwisho wa Kadi"
                  type="date"
                  value={formData.cardInfo.cardExpiryDate}
                  onChange={(e) => handleInputChange('cardInfo', 'cardExpiryDate', e.target.value)}
                />

                <div className="p-3 bg-white rounded border border-gray-200">
                  <p className="text-xs text-gray-600 mb-1">Karibu</p>
                  <p className="font-bold">Login Credentials:</p>
                  <p className="text-sm mt-2">
                    <strong>Kadi:</strong> {formData.cardInfo.cardNumber || '------'}<br/>
                    <strong>Nenosiri:</strong> Utabadilisha baada ya kuingia kwa mara ya kwanza
                  </p>
                </div>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  ✅ Hakikisha kuwa maelezo yote yako ni sahihi kabla ya kumalizia usajili. 
                  Kadi hii itakuwa namba yako ya kipekee kwenye mfumo na itatumika kila wakati unaingia dashboard.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Navigation */}
        <Card className="mt-6 flex justify-between items-center">
          <Button
            type="button"
            onClick={handlePreviousStep}
            variant="outline"
            disabled={currentStep === 1}
          >
            ← Nyuma
          </Button>
          
          {currentStep < totalSteps ? (
            <Button
              type="button"
              onClick={handleNextStep}
              variant="primary"
            >
              Mbele →
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={loading}
              className="bg-green-600 hover:bg-green-700"
            >
              {loading ? 'Inaandika...' : '✓ Kumalizia Usajili'}
            </Button>
          )}
        </Card>
      </form>
    </div>
  );
};

export default RegistrationComplete;
