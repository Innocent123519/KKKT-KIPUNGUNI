import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, ArrowLeft, CheckCircle, Plus, Trash2, Upload } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import Input from '../../components/Common/Input';

const Registration = () => {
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
      placeOfBirth: '',
      profileImage: null
    },

    // B. Wategemezi na Ndoa
    dependents: [],
    maritalInfo: {
      maritalStatus: 'SIJAOA',
      spouseName: '',
      marriageDate: '',
      marriageMonth: '',
      marriageYear: '',
      isChristianMarriage: 'HAPANA',
      communityName: ''
    },
    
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
      workplace: ''
    },

    // E. Ushiriki wa Huduma
    churchServices: {
      fellowship: false,
      bibleStudy: false,
      visitSick: false,
      mainChoir: false,
      youthChoir: false,
      evangelismChoir: false,
      womenChoir: false,
      groups: [],
      roles: []
    },

    // F. Ahadi yako kwa Bwana
    pledges: {
      buildingPledgeAmount: 0,
      buildingPledgeDescription: '',
      leadershipPledgeAmount: 0,
      leadershipPledgeDescription: '',
      strengthenMembershipAmount: 0,
      strengthenMembershipDescription: ''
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
      status: 'ACTIVE',
      previousMemberId: ''
    }
  });

  const [dependentInput, setDependentInput] = useState({ name: '', relationship: '', age: '' });
  const [skillInput, setSkillInput] = useState('');
  const [languageInput, setLanguageInput] = useState('');

  // STEP 1: A. Taarifa Binafsi (Personal Info)
  const renderStepA = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">A. Taarifa Binafsi</h2>
      <p className="text-gray-600">Jaza taarifa zako za msingi (LAZIMA *)</p>

      <div className="space-y-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <Input
          label="Namba ya Zamani ya Msharika (si lazima)"
          placeholder="Weka namba ya zamani (kama kulikuwa na)"
          value={formData.membershipInfo.previousMemberId}
          onChange={(e) => setFormData({
            ...formData,
            membershipInfo: {...formData.membershipInfo, previousMemberId: e.target.value}
          })}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Jina la Kwanza <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            placeholder="Weka jina la kwanza"
            className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 ${!formData.personalInfo.firstName ? 'border-red-300' : 'border-gray-300'}`}
            value={formData.personalInfo.firstName}
            onChange={(e) => setFormData({
              ...formData,
              personalInfo: {...formData.personalInfo, firstName: e.target.value}
            })}
            required
          />
          {!formData.personalInfo.firstName && <p className="text-xs text-red-600 mt-1">Jina la kwanza ni lazima</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Jina la Mwisho <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            placeholder="Weka jina la mwisho"
            className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 ${!formData.personalInfo.lastName ? 'border-red-300' : 'border-gray-300'}`}
            value={formData.personalInfo.lastName}
            onChange={(e) => setFormData({
              ...formData,
              personalInfo: {...formData.personalInfo, lastName: e.target.value}
            })}
            required
          />
          {!formData.personalInfo.lastName && <p className="text-xs text-red-600 mt-1">Jina la mwisho ni lazima</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Jinsia <span className="text-red-600">*</span>
          </label>
          <select 
            className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 ${!formData.personalInfo.gender ? 'border-red-300' : 'border-gray-300'}`}
            value={formData.personalInfo.gender}
            onChange={(e) => setFormData({
              ...formData,
              personalInfo: {...formData.personalInfo, gender: e.target.value}
            })}
            required
          >
            <option value="">Chagua jinsia</option>
            <option value="MWANAUME">Mwanaume</option>
            <option value="MWANAMKE">Mwanamke</option>
          </select>
          {!formData.personalInfo.gender && <p className="text-xs text-red-600 mt-1">Jinsia ni lazima</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tarehe ya Kuzaliwa <span className="text-red-600">*</span>
          </label>
          <input
            type="date"
            className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 ${!formData.personalInfo.dateOfBirth ? 'border-red-300' : 'border-gray-300'}`}
            value={formData.personalInfo.dateOfBirth}
            onChange={(e) => setFormData({
              ...formData,
              personalInfo: {...formData.personalInfo, dateOfBirth: e.target.value}
            })}
            required
          />
          {!formData.personalInfo.dateOfBirth && <p className="text-xs text-red-600 mt-1">Tarehe ya kuzaliwa ni lazima</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mahali pa Kuzaliwa <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            placeholder="Mf. Dar es Salaam, Arusha"
            className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 ${!formData.personalInfo.placeOfBirth ? 'border-red-300' : 'border-gray-300'}`}
            value={formData.personalInfo.placeOfBirth}
            onChange={(e) => setFormData({
              ...formData,
              personalInfo: {...formData.personalInfo, placeOfBirth: e.target.value}
            })}
            required
          />
          {!formData.personalInfo.placeOfBirth && <p className="text-xs text-red-600 mt-1">Mahali pa kuzaliwa ni lazima</p>}
        </div>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition">
        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
        <p className="text-sm text-gray-600 mb-2">Pakia picha yako (si lazima)</p>
        <input
          type="file"
          accept="image/*"
          className="block w-full text-sm text-gray-500"
          onChange={(e) => setFormData({
            ...formData,
            personalInfo: {...formData.personalInfo, profileImage: e.target.files[0]}
          })}
        />
      </div>
    </div>
  );

  // STEP 2: B. Ndoa na Wategemezi (Marital Status & Dependents)
  const addDependent = () => {
    if (!dependentInput.name || !dependentInput.relationship) {
      toast.error('Tafadhali jaza jina na uhusiano wa mtegemezi');
      return;
    }
    setFormData({
      ...formData,
      dependents: [...formData.dependents, {...dependentInput, id: Date.now()}]
    });
    setDependentInput({ name: '', relationship: '', age: '' });
    toast.success('Mtegemezi ameongezwa');
  };

  const removeDependent = (id) => {
    setFormData({
      ...formData,
      dependents: formData.dependents.filter(d => d.id !== id)
    });
  };

  const renderStepB = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">B. Ndoa na Wategemezi</h2>
      <p className="text-gray-600">Jaza taarifa za ndoa na wategemezi wako</p>

      {/* Marital Status Section */}
      <div className="space-y-4 p-4 bg-rose-50 rounded-lg border border-rose-200">
        <h3 className="font-semibold text-gray-700">💍 Ndoa</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Hadhi ya Ndoa *</label>
            <select 
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
              value={formData.maritalInfo.maritalStatus}
              onChange={(e) => setFormData({
                ...formData,
                maritalInfo: {...formData.maritalInfo, maritalStatus: e.target.value}
              })}
              required
            >
              <option value="SIJAOA">Sijaoa / Sijaolewa</option>
              <option value="NIMEOA">Nimeoa / Nimeolewa</option>
              <option value="MJANE">Mjane / Mgane</option>
              <option value="TALAKIWA">Talakiwa / Tengana</option>
            </select>
          </div>

          {(formData.maritalInfo.maritalStatus === 'NIMEOA' || formData.maritalInfo.maritalStatus === 'TALAKIWA' || formData.maritalInfo.maritalStatus === 'MJANE') && (
            <>
              <Input
                label="Jina la Mwenza"
                placeholder="Jina la mwenza wako"
                value={formData.maritalInfo.spouseName}
                onChange={(e) => setFormData({
                  ...formData,
                  maritalInfo: {...formData.maritalInfo, spouseName: e.target.value}
                })}
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tarehe ya Ndoa</label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    placeholder="Siku"
                    min="1"
                    max="31"
                    className="px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                    value={formData.maritalInfo.marriageDate}
                    onChange={(e) => setFormData({
                      ...formData,
                      maritalInfo: {...formData.maritalInfo, marriageDate: e.target.value}
                    })}
                  />
                  <input
                    type="number"
                    placeholder="Mwezi"
                    min="1"
                    max="12"
                    className="px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                    value={formData.maritalInfo.marriageMonth}
                    onChange={(e) => setFormData({
                      ...formData,
                      maritalInfo: {...formData.maritalInfo, marriageMonth: e.target.value}
                    })}
                  />
                  <input
                    type="number"
                    placeholder="Mwaka"
                    min="1900"
                    max={new Date().getFullYear()}
                    className="px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                    value={formData.maritalInfo.marriageYear}
                    onChange={(e) => setFormData({
                      ...formData,
                      maritalInfo: {...formData.maritalInfo, marriageYear: e.target.value}
                    })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ndoa ya Kikristo *</label>
                <select 
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                  value={formData.maritalInfo.isChristianMarriage}
                  onChange={(e) => setFormData({
                    ...formData,
                    maritalInfo: {...formData.maritalInfo, isChristianMarriage: e.target.value}
                  })}
                >
                  <option value="HAPANA">Hapana</option>
                  <option value="NDIO">Ndio</option>
                </select>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Dependents Section */}
      <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-gray-700">👨‍👩‍👧‍👦 Wategemezi</h3>
        <p className="text-sm text-gray-600">Ongeza watoto na wanafamilia wanaokutegemea</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Input
            label="Jina la Mtegemezi"
            placeholder="Jina kamili"
            value={dependentInput.name}
            onChange={(e) => setDependentInput({...dependentInput, name: e.target.value})}
          />
          
          <Input
            label="Uhusiano"
            placeholder="Mf. Mtoto, Ndugu, Wazazi"
            value={dependentInput.relationship}
            onChange={(e) => setDependentInput({...dependentInput, relationship: e.target.value})}
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tarehe ya Kuzaliwa</label>
            <input
              type="date"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={dependentInput.age}
              onChange={(e) => setDependentInput({...dependentInput, age: e.target.value})}
            />
          </div>
        </div>

        <Button type="button" onClick={addDependent} className="w-full md:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Ongeza Mtegemezi
        </Button>

        <div className="space-y-3">
          {formData.dependents.map((dependent, idx) => (
            <div key={dependent.id} className="flex items-center justify-between bg-white p-4 rounded-lg border border-blue-200">
              <div>
                <p className="font-medium text-gray-800">{idx + 1}. {dependent.name}</p>
                <p className="text-sm text-gray-600">{dependent.relationship} • {dependent.age ? new Date(dependent.age).toLocaleDateString('sw-TZ') : 'Tarehe haijabainishwa'}</p>
              </div>
              <button
                type="button"
                onClick={() => removeDependent(dependent.id)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Community/Group Selection */}
      <div className="space-y-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
        <h3 className="font-semibold text-gray-700">👥 Jumuiya Yako</h3>
        <select 
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          value={formData.membershipInfo.communityName}
          onChange={(e) => setFormData({
            ...formData,
            membershipInfo: {...formData.membershipInfo, communityName: e.target.value}
          })}
          required
        >
          <option value="">Chagua jumuiya yako *</option>
          <option value="Vijana">Vijana</option>
          <option value="Wamama">Wamama</option>
          <option value="Wazee">Wazee</option>
          <option value="Wanaume">Wanaume</option>
          <option value="Watoto">Watoto</option>
          <option value="Furaha">Furaha</option>
        </select>
      </div>
    </div>
  );

  // STEP 3: C. Mawasiliano (Contact)
  const renderStepC = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">C. Mawasiliano</h2>
      <p className="text-gray-600">Jaza taarifa za kuwasiliana nawe</p>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-700">📞 Nambari za Simu</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Nambari ya Simu Kuu *"
            placeholder="+255 712 345 678"
            value={formData.contact.primaryPhone}
            onChange={(e) => setFormData({
              ...formData,
              contact: {...formData.contact, primaryPhone: e.target.value}
            })}
            required
          />
          
          <Input
            label="Nambari ya Simu Nyingine (si lazima)"
            placeholder="+255 712 345 679"
            value={formData.contact.secondaryPhone}
            onChange={(e) => setFormData({
              ...formData,
              contact: {...formData.contact, secondaryPhone: e.target.value}
            })}
          />
        </div>

        <Input
          label="Barua Pepe (si lazima)"
          type="email"
          placeholder="example@email.com"
          value={formData.contact.email}
          onChange={(e) => setFormData({
            ...formData,
            contact: {...formData.contact, email: e.target.value}
          })}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-700">🏠 Anwani ya Kimwili</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Mtaa"
            placeholder="Jina la mtaa"
            value={formData.contact.physicalAddress.street}
            onChange={(e) => setFormData({
              ...formData,
              contact: {
                ...formData.contact,
                physicalAddress: {...formData.contact.physicalAddress, street: e.target.value}
              }
            })}
          />
          
          <Input
            label="Kata"
            placeholder="Jina la kata"
            value={formData.contact.physicalAddress.ward}
            onChange={(e) => setFormData({
              ...formData,
              contact: {
                ...formData.contact,
                physicalAddress: {...formData.contact.physicalAddress, ward: e.target.value}
              }
            })}
          />
          
          <Input
            label="Wilaya"
            placeholder="Jina la wilaya"
            value={formData.contact.physicalAddress.district}
            onChange={(e) => setFormData({
              ...formData,
              contact: {
                ...formData.contact,
                physicalAddress: {...formData.contact.physicalAddress, district: e.target.value}
              }
            })}
          />
          
          <Input
            label="Kikoa"
            placeholder="Jina la kikoa"
            value={formData.contact.physicalAddress.region}
            onChange={(e) => setFormData({
              ...formData,
              contact: {
                ...formData.contact,
                physicalAddress: {...formData.contact.physicalAddress, region: e.target.value}
              }
            })}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-700">💼 Mahali pa Kazi</h3>
        <Input
          label="Mahali pa Kazi (si lazima)"
          placeholder="Jina la kampuni au shimoni"
          value={formData.education.workplace}
          onChange={(e) => setFormData({
            ...formData,
            education: {...formData.education, workplace: e.target.value}
          })}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-700">🚨 Mwasiliano wa Dharura</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Jina la Mtetea wa Dharura"
            placeholder="Jina kamili"
            value={formData.contact.emergencyContact.name}
            onChange={(e) => setFormData({
              ...formData,
              contact: {
                ...formData.contact,
                emergencyContact: {...formData.contact.emergencyContact, name: e.target.value}
              }
            })}
          />
          
          <Input
            label="Simu ya Mtetea"
            placeholder="+255 712 345 678"
            value={formData.contact.emergencyContact.phone}
            onChange={(e) => setFormData({
              ...formData,
              contact: {
                ...formData.contact,
                emergencyContact: {...formData.contact.emergencyContact, phone: e.target.value}
              }
            })}
          />
          
          <Input
            label="Uhusiano"
            placeholder="Mf. Mke, Mume, Ndugu"
            value={formData.contact.emergencyContact.relationship}
            onChange={(e) => setFormData({
              ...formData,
              contact: {
                ...formData.contact,
                emergencyContact: {...formData.contact.emergencyContact, relationship: e.target.value}
              }
            })}
          />
        </div>
      </div>
    </div>
  );

  // STEP 4: D. Elimu na Ujuzi (Education)
  const addSkill = () => {
    if (!skillInput.trim()) {
      toast.error('Tafadhali weka ujuzi');
      return;
    }
    setFormData({
      ...formData,
      education: {
        ...formData.education,
        skills: [...formData.education.skills, skillInput]
      }
    });
    setSkillInput('');
  };

  const removeSkill = (index) => {
    setFormData({
      ...formData,
      education: {
        ...formData.education,
        skills: formData.education.skills.filter((_, i) => i !== index)
      }
    });
  };

  const addLanguage = () => {
    if (!languageInput.trim()) {
      toast.error('Tafadhali weka lugha');
      return;
    }
    setFormData({
      ...formData,
      education: {
        ...formData.education,
        languages: [...formData.education.languages, languageInput]
      }
    });
    setLanguageInput('');
  };

  const removeLanguage = (index) => {
    setFormData({
      ...formData,
      education: {
        ...formData.education,
        languages: formData.education.languages.filter((_, i) => i !== index)
      }
    });
  };

  const renderStepD = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">D. Elimu na Ujuzi</h2>
      <p className="text-gray-600">Jaza taarifa za elimu na ujuzi wako</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Kiwango cha Elimu</label>
          <select 
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={formData.education.level}
            onChange={(e) => setFormData({
              ...formData,
              education: {...formData.education, level: e.target.value}
            })}
          >
            <option value="PRIMARY">Shule ya Msingi</option>
            <option value="SECONDARY">Shule ya Sekondari</option>
            <option value="DIPLOMA">Diploma</option>
            <option value="DEGREE">Shahada</option>
            <option value="MASTERS">Master</option>
            <option value="PHDEDU">PhD</option>
          </select>
        </div>

        <Input
          label="Mikakati ya Masomo (si lazima)"
          placeholder="Mf. Historia, Sayansi, Biashara"
          value={formData.education.fieldOfStudy}
          onChange={(e) => setFormData({
            ...formData,
            education: {...formData.education, fieldOfStudy: e.target.value}
          })}
        />

        <Input
          label="Shule/Chuo"
          placeholder="Jina la shule au chuo"
          value={formData.education.institution}
          onChange={(e) => setFormData({
            ...formData,
            education: {...formData.education, institution: e.target.value}
          })}
        />

        <Input
          label="Miaka iliyokamilika"
          type="number"
          placeholder="Idadi ya miaka"
          value={formData.education.yearsCompleted}
          onChange={(e) => setFormData({
            ...formData,
            education: {...formData.education, yearsCompleted: e.target.value}
          })}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-700">🔧 Ujuzi</h3>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Jina la ujuzi"
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
          />
          <Button type="button" onClick={addSkill}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.education.skills.map((skill, idx) => (
            <div key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full flex items-center gap-2">
              <span className="text-sm">{skill}</span>
              <button type="button" onClick={() => removeSkill(idx)} className="text-blue-600 hover:text-blue-800">
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-700">🗣️ Lugha</h3>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Jina la lugha"
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={languageInput}
            onChange={(e) => setLanguageInput(e.target.value)}
          />
          <Button type="button" onClick={addLanguage}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.education.languages.map((lang, idx) => (
            <div key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded-full flex items-center gap-2">
              <span className="text-sm">{lang}</span>
              <button type="button" onClick={() => removeLanguage(idx)} className="text-green-600 hover:text-green-800">
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // STEP 5: E. Ushiriki wa Huduma (Church Services)
  const renderStepE = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">E. Ushiriki wa Huduma Kanisani</h2>
      <p className="text-gray-600">Chagua huduma unazohitaji na kuvunjika nao katika kanisa</p>

      {/* Fellowship & Bible Study */}
      <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-gray-700">📖 Kusikiliza Neno</h3>
        <div className="space-y-3">
          <label className="flex items-center p-3 border border-blue-300 rounded-lg hover:bg-blue-100 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.churchServices.fellowship}
              onChange={(e) => setFormData({
                ...formData,
                churchServices: {...formData.churchServices, fellowship: e.target.checked}
              })}
              className="h-4 w-4 text-blue-600 rounded"
            />
            <span className="ml-3 text-sm">Fellowship / Kuwa katika kundi la waumini</span>
          </label>
          
          <label className="flex items-center p-3 border border-blue-300 rounded-lg hover:bg-blue-100 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.churchServices.bibleStudy}
              onChange={(e) => setFormData({
                ...formData,
                churchServices: {...formData.churchServices, bibleStudy: e.target.checked}
              })}
              className="h-4 w-4 text-blue-600 rounded"
            />
            <span className="ml-3 text-sm">Kufundisha Shule ya Jumapili</span>
          </label>
          
          <label className="flex items-center p-3 border border-blue-300 rounded-lg hover:bg-blue-100 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.churchServices.visitSick}
              onChange={(e) => setFormData({
                ...formData,
                churchServices: {...formData.churchServices, visitSick: e.target.checked}
              })}
              className="h-4 w-4 text-blue-600 rounded"
            />
            <span className="ml-3 text-sm">Kutembelea Wagonjwa na Wajilalani</span>
          </label>
        </div>
      </div>

      {/* Choirs */}
      <div className="space-y-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
        <h3 className="font-semibold text-gray-700">🎵 Vikundi vya Kuimba</h3>
        <div className="space-y-3">
          <label className="flex items-center p-3 border border-purple-300 rounded-lg hover:bg-purple-100 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.churchServices.mainChoir}
              onChange={(e) => setFormData({
                ...formData,
                churchServices: {...formData.churchServices, mainChoir: e.target.checked}
              })}
              className="h-4 w-4 text-purple-600 rounded"
            />
            <span className="ml-3 text-sm">Kwaya Kuu</span>
          </label>
          
          <label className="flex items-center p-3 border border-purple-300 rounded-lg hover:bg-purple-100 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.churchServices.youthChoir}
              onChange={(e) => setFormData({
                ...formData,
                churchServices: {...formData.churchServices, youthChoir: e.target.checked}
              })}
              className="h-4 w-4 text-purple-600 rounded"
            />
            <span className="ml-3 text-sm">Kwaya ya Vijana</span>
          </label>
          
          <label className="flex items-center p-3 border border-purple-300 rounded-lg hover:bg-purple-100 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.churchServices.evangelismChoir}
              onChange={(e) => setFormData({
                ...formData,
                churchServices: {...formData.churchServices, evangelismChoir: e.target.checked}
              })}
              className="h-4 w-4 text-purple-600 rounded"
            />
            <span className="ml-3 text-sm">Kwaya ya Uinjilisti</span>
          </label>
          
          <label className="flex items-center p-3 border border-purple-300 rounded-lg hover:bg-purple-100 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.churchServices.womenChoir}
              onChange={(e) => setFormData({
                ...formData,
                churchServices: {...formData.churchServices, womenChoir: e.target.checked}
              })}
              className="h-4 w-4 text-purple-600 rounded"
            />
            <span className="ml-3 text-sm">Kwaya ya Wamama</span>
          </label>
        </div>
      </div>

      {/* Groups */}
      <div className="space-y-4 p-4 bg-green-50 rounded-lg border border-green-200">
        <h3 className="font-semibold text-gray-700">👥 Vikundi Maalum</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { id: 'VIJANA', label: 'Vijana' },
            { id: 'WAMAMA', label: 'Wamama' },
            { id: 'WAZEE', label: 'Wazee' },
            { id: 'WANAUME', label: 'Wanaume' },
            { id: 'WATOTO', label: 'Watoto' },
            { id: 'FURAHA', label: 'Furaha' }
          ].map(group => (
            <label key={group.id} className="flex items-center p-3 border border-green-300 rounded-lg hover:bg-green-100 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.churchServices.groups.includes(group.id)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setFormData({
                      ...formData,
                      churchServices: {
                        ...formData.churchServices,
                        groups: [...formData.churchServices.groups, group.id]
                      }
                    });
                  } else {
                    setFormData({
                      ...formData,
                      churchServices: {
                        ...formData.churchServices,
                        groups: formData.churchServices.groups.filter(g => g !== group.id)
                      }
                    });
                  }
                }}
                className="h-4 w-4 text-green-600 rounded"
              />
              <span className="ml-2 text-sm">{group.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  // STEP 6: F. Ahadi yako kwa Bwana (Pledges & Card Number)
  const generateCardNumber = () => {
    const cardNum = Math.floor(100000 + Math.random() * 900000).toString();
    return cardNum;
  };

  const renderStepF = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">F. Ahadi Yako kwa Bwana</h2>
      <p className="text-gray-600">Jaza ahadi zako za kuvunjika katika kanisa</p>

      <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-gray-700">🏗️ Ahadi ya Jengo</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Kiasi cha Ahadi (TZS)"
            type="number"
            placeholder="Weka kiasi"
            value={formData.pledges.buildingPledgeAmount}
            onChange={(e) => setFormData({
              ...formData,
              pledges: {...formData.pledges, buildingPledgeAmount: parseInt(e.target.value) || 0}
            })}
          />
          <Input
            label="Maelezo (si lazima)"
            placeholder="Mf. Kwa mwaka 2024, kila mwezi"
            value={formData.pledges.buildingPledgeDescription}
            onChange={(e) => setFormData({
              ...formData,
              pledges: {...formData.pledges, buildingPledgeDescription: e.target.value}
            })}
          />
        </div>
      </div>

      <div className="space-y-4 p-4 bg-green-50 rounded-lg border border-green-200">
        <h3 className="font-semibold text-gray-700">👔 Ahadi ya Uwakili</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Kiasi cha Ahadi (TZS)"
            type="number"
            placeholder="Weka kiasi"
            value={formData.pledges.leadershipPledgeAmount}
            onChange={(e) => setFormData({
              ...formData,
              pledges: {...formData.pledges, leadershipPledgeAmount: parseInt(e.target.value) || 0}
            })}
          />
          <Input
            label="Maelezo (si lazima)"
            placeholder="Kwa ajili ya imarisha hadharani"
            value={formData.pledges.leadershipPledgeDescription}
            onChange={(e) => setFormData({
              ...formData,
              pledges: {...formData.pledges, leadershipPledgeDescription: e.target.value}
            })}
          />
        </div>
      </div>

      <div className="space-y-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
        <h3 className="font-semibold text-gray-700">💪 Ahadi ya Imarisha Usharika</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Kiasi cha Ahadi (TZS)"
            type="number"
            placeholder="Weka kiasi"
            value={formData.pledges.strengthenMembershipAmount}
            onChange={(e) => setFormData({
              ...formData,
              pledges: {...formData.pledges, strengthenMembershipAmount: parseInt(e.target.value) || 0}
            })}
          />
          <Input
            label="Maelezo (si lazima)"
            placeholder="Kwa ajili ya kusambaza Bibilia, matangazo"
            value={formData.pledges.strengthenMembershipDescription}
            onChange={(e) => setFormData({
              ...formData,
              pledges: {...formData.pledges, strengthenMembershipDescription: e.target.value}
            })}
          />
        </div>
      </div>

      <div className="space-y-4 p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg border-2 border-blue-300">
        <h3 className="font-semibold text-gray-700">🎫 Namba ya Kadi Yako</h3>
        <p className="text-sm text-gray-600">Namba ya kadi itajigenereza otomatiki wakati unapokamilisha usajili. Hii utakayotumia kuingia kwenye dashboard yako.</p>
        {formData.cardInfo.cardNumber && (
          <div className="bg-white p-4 rounded border-2 border-blue-500 text-center">
            <p className="text-sm text-gray-600 mb-2">Namba ya Kadi Yako:</p>
            <p className="text-3xl font-bold text-blue-600 tracking-widest">{formData.cardInfo.cardNumber}</p>
            <p className="text-xs text-gray-500 mt-2">Kumbuka namba hii kwa ajili ya kuingia</p>
          </div>
        )}
      </div>
    </div>
  );

  const validateStep = () => {
    if (currentStep === 1) {
      // Step 1: Taarifa Binafsi validation
      if (!formData.personalInfo.firstName || !formData.personalInfo.firstName.trim()) {
        toast.error('Jina la kwanza ni lazima');
        return false;
      }
      if (!formData.personalInfo.lastName || !formData.personalInfo.lastName.trim()) {
        toast.error('Jina la mwisho ni lazima');
        return false;
      }
      if (!formData.personalInfo.gender) {
        toast.error('Tafadhali chagua jinsia');
        return false;
      }
      if (!formData.personalInfo.dateOfBirth) {
        toast.error('Tarehe ya kuzaliwa ni lazima');
        return false;
      }
      if (!formData.personalInfo.placeOfBirth || !formData.personalInfo.placeOfBirth.trim()) {
        toast.error('Mahali pa kuzaliwa ni lazima');
        return false;
      }
      return true;
    } 
    else if (currentStep === 2) {
      // Step 2: Ndoa na Wategemezi validation
      if (!formData.maritalInfo.maritalStatus) {
        toast.error('Tafadhali chagua hadhi ya ndoa');
        return false;
      }
      // If married, must provide spouse name
      if ((formData.maritalInfo.maritalStatus === 'NIMEOA' || formData.maritalInfo.maritalStatus === 'MJANE' || formData.maritalInfo.maritalStatus === 'TALAKIWA')) {
        if (!formData.maritalInfo.spouseName || !formData.maritalInfo.spouseName.trim()) {
          toast.error('Tafadhali weka jina la mwenza');
          return false;
        }
        if (!formData.maritalInfo.marriageDate || !formData.maritalInfo.marriageMonth || !formData.maritalInfo.marriageYear) {
          toast.error('Tafadhali weka tarehe kamili ya ndoa');
          return false;
        }
        if (!formData.maritalInfo.isChristianMarriage) {
          toast.error('Tafadhali kamatia ikiwa ndoa ya kikristo');
          return false;
        }
      }
      if (!formData.membershipInfo.communityName) {
        toast.error('Tafadhali chagua jumuiya yako');
        return false;
      }
      return true;
    } 
    else if (currentStep === 3) {
      // Step 3: Mawasiliano validation
      if (!formData.contact.primaryPhone || !formData.contact.primaryPhone.trim()) {
        toast.error('Nambari ya simu ya msingi ni lazima');
        return false;
      }
      // Validate phone number format (basic)
      if (formData.contact.primaryPhone.length < 9) {
        toast.error('Nambari ya simu ni fupi sana');
        return false;
      }
      if (formData.contact.email && !formData.contact.email.includes('@')) {
        toast.error('Barua pepe si sahihi');
        return false;
      }
      return true;
    } 
    else if (currentStep === 4) {
      // Step 4: Elimu na Ujuzi validation - mostly optional
      return true;
    }
    else if (currentStep === 5) {
      // Step 5: Ushiriki wa Huduma validation - optional
      return true;
    }
    else if (currentStep === 6) {
      // Step 6: Ahadi validation
      if (!formData.membershipInfo.communityName) {
        toast.error('Tafadhali chagua jumuiya yako');
        return false;
      }
      if (!formData.cardInfo.cardNumber) {
        const newCardNumber = generateCardNumber();
        setFormData({
          ...formData,
          cardInfo: {...formData.cardInfo, cardNumber: newCardNumber}
        });
      }
      return true;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep()) return;

    setLoading(true);

    try {
      let cardNumber = formData.cardInfo.cardNumber;
      if (!cardNumber) {
        cardNumber = generateCardNumber();
      }

      const memberId = `KKKT-${Date.now().toString().slice(-6)}`;
      setNewMemberId(memberId);
      setNewCardNumber(cardNumber);

      const currentUser = JSON.parse(localStorage.getItem('church_user') || '{}');
      
      const memberData = {
        id: memberId,
        cardNumber: cardNumber,
        personalInfo: formData.personalInfo,
        maritalInfo: formData.maritalInfo,
        dependents: formData.dependents,
        contact: formData.contact,
        education: formData.education,
        churchServices: formData.churchServices,
        pledges: formData.pledges,
        membershipInfo: formData.membershipInfo,
        registeredBy: currentUser.firstName || 'System',
        registeredDate: new Date().toISOString(),
        status: 'ACTIVE'
      };

      const existingMembers = JSON.parse(localStorage.getItem('church_members') || '[]');
      existingMembers.push(memberData);
      localStorage.setItem('church_members', JSON.stringify(existingMembers));

      const userData = {
        id: Date.now(),
        firstName: formData.personalInfo.firstName,
        lastName: formData.personalInfo.lastName,
        email: formData.contact.email,
        cardNumber: cardNumber,
        password: '1234',
        role: 'msharika',
        joinDate: new Date().toISOString().split('T')[0],
        memberId: memberId
      };

      const registeredUsers = JSON.parse(localStorage.getItem('registered_msharika_users') || '[]');
      registeredUsers.push(userData);
      localStorage.setItem('registered_msharika_users', JSON.stringify(registeredUsers));

      console.log('New member registered:', memberData);
      
      toast.success(`Mshirika ${formData.personalInfo.firstName} amesajiliwa kikamilifu!`);
      setRegistrationSuccess(true);

    } catch (error) {
      toast.error('Hitilafu katika usajili. Tafadhali jaribu tena.');
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNewRegistration = () => {
    setRegistrationSuccess(false);
    setCurrentStep(1);
    setFormData({
      personalInfo: {
        firstName: '',
        lastName: '',
        gender: '',
        dateOfBirth: '',
        placeOfBirth: '',
        profileImage: null
      },
      dependents: [],
      maritalInfo: {
        maritalStatus: 'SIJAOA',
        spouseName: '',
        marriageDate: '',
        marriageMonth: '',
        marriageYear: '',
        isChristianMarriage: 'HAPANA',
        communityName: ''
      },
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
      education: {
        level: 'PRIMARY',
        institution: '',
        fieldOfStudy: '',
        yearsCompleted: '',
        skills: [],
        languages: [],
        workplace: ''
      },
      churchServices: {
        fellowship: false,
        bibleStudy: false,
        visitSick: false,
        mainChoir: false,
        youthChoir: false,
        evangelismChoir: false,
        womenChoir: false,
        groups: [],
        roles: []
      },
      pledges: {
        buildingPledgeAmount: 0,
        buildingPledgeDescription: '',
        leadershipPledgeAmount: 0,
        leadershipPledgeDescription: '',
        strengthenMembershipAmount: 0,
        strengthenMembershipDescription: ''
      },
      cardInfo: {
        cardNumber: '',
        cardIssueDate: new Date().toISOString().split('T')[0]
      },
      membershipInfo: {
        communityName: '',
        dateOfRegistration: new Date().toISOString().split('T')[0],
        status: 'ACTIVE',
        previousMemberId: ''
      }
    });
  };

  if (registrationSuccess) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Usajili Umekamilika! 🎉</h1>
            <p className="text-gray-600">Mshirika mpya amesajiliwa kikamilifu</p>
          </div>
          <Button onClick={handleNewRegistration}>
            <UserPlus className="h-4 w-4 mr-2" />
            Sajili Mwingine
          </Button>
        </div>

        <Card className="text-center">
          <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Hongera!</h2>
          <p className="text-gray-600 mb-8">
            Mshirika <strong>{formData.personalInfo.firstName} {formData.personalInfo.lastName}</strong> amesajiliwa kikamilifu sasa!
          </p>
          
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-8 mb-8 text-left">
            <p className="text-sm opacity-80 mb-2">NAMBA YA MSHIRIKA</p>
            <p className="text-2xl font-bold mb-6">{newMemberId}</p>
            <div className="border-t border-white opacity-50 pt-4">
              <p className="text-sm opacity-80 mb-1">NAMBA YA KADI</p>
              <p className="text-3xl font-bold tracking-widest">{newCardNumber}</p>
              <p className="text-xs opacity-60 mt-2">Tumia namba hii na kadi yako kuingia</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Jina Kamili</p>
              <p className="font-semibold">{formData.personalInfo.firstName} {formData.personalInfo.lastName}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Simu</p>
              <p className="font-semibold">{formData.contact.primaryPhone}</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600">Jumuiya</p>
              <p className="font-semibold">{formData.membershipInfo.communityName}</p>
            </div>
          </div>
          
          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={handlePrint}>
              🖨️ Chapisha Kumbukumbu
            </Button>
            <Button onClick={() => navigate('/members')}>
              👥 Angalia Orodha ya Washirika
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Usajili wa Mshirika Mpya - Hatua {currentStep} kwa {totalSteps}</h1>
          <p className="text-gray-600">Jaza fomu hii kumsajili mshirika mpya</p>
        </div>
        <Button variant="outline" onClick={() => navigate('/members')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Rudi
        </Button>
      </div>

      <div className="mb-8 bg-gray-200 rounded-full h-2 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-blue-600 to-purple-600 h-full transition-all duration-300"
          style={{width: `${(currentStep / totalSteps) * 100}%`}}
        ></div>
      </div>

      <Card>
        <form onSubmit={currentStep === totalSteps ? handleSubmit : (e) => {e.preventDefault(); handleNext();}}>
          {currentStep === 1 && renderStepA()}
          {currentStep === 2 && renderStepB()}
          {currentStep === 3 && renderStepC()}
          {currentStep === 4 && renderStepD()}
          {currentStep === 5 && renderStepE()}
          {currentStep === 6 && renderStepF()}

          <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
            >
              ← Nyuma
            </Button>
            
            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/members')}
              >
                Ghairi
              </Button>
              
              <Button
                type={currentStep === totalSteps ? "submit" : "button"}
                onClick={currentStep === totalSteps ? undefined : handleNext}
                loading={loading}
                className="px-8"
              >
                {currentStep === totalSteps ? (
                  <>
                    <UserPlus className="h-4 w-4 mr-2" />
                    {loading ? 'Inakamilisha...' : 'Kamilisha Usajili'}
                  </>
                ) : (
                  <>
                    Endelea →
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Registration;
