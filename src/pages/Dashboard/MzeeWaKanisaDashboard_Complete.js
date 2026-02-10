import React, { useState, useEffect } from 'react';
import { Users, CheckCircle, AlertCircle, Shield, Plus, Edit2, Trash2, X } from 'lucide-react';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import toast from 'react-hot-toast';

const MzeeWaKanisaDashboard = () => {
  const [groups, setGroups] = useState([]);
  const [roles, setRoles] = useState([]);
  const [pendingApprovals, setPendingApprovals] = useState([]);

  const [showAddGroup, setShowAddGroup] = useState(false);
  const [showAddRole, setShowAddRole] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [editingRole, setEditingRole] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    const storedGroups = JSON.parse(localStorage.getItem('groups_list') || '[]');
    const storedRoles = JSON.parse(localStorage.getItem('roles_list') || '[]');
    const storedPending = JSON.parse(localStorage.getItem('pending_approvals') || '[]');

    setGroups(storedGroups);
    setRoles(storedRoles);
    setPendingApprovals(storedPending);
  };

  // Group Management
  const handleAddGroup = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    if (editingGroup) {
      const updated = groups.map(g => g.id === editingGroup.id ? {
        ...g,
        name: formData.get('name'),
        description: formData.get('description'),
        leader: formData.get('leader'),
        status: formData.get('status')
      } : g);
      setGroups(updated);
      localStorage.setItem('groups_list', JSON.stringify(updated));
      toast.success('Kikundi kimehariri');
      setEditingGroup(null);
    } else {
      const newGroup = {
        id: Date.now(),
        name: formData.get('name'),
        description: formData.get('description'),
        leader: formData.get('leader'),
        status: 'Pending',
        createdDate: new Date().toISOString().split('T')[0],
        members: []
      };
      const updated = [...groups, newGroup];
      setGroups(updated);
      localStorage.setItem('groups_list', JSON.stringify(updated));

      // Add to pending approvals
      const newPending = {
        id: newGroup.id,
        type: 'group',
        name: newGroup.name,
        createdDate: new Date().toLocaleString(),
        status: 'pending'
      };
      const updatedPending = [...pendingApprovals, newPending];
      setPendingApprovals(updatedPending);
      localStorage.setItem('pending_approvals', JSON.stringify(updatedPending));

      toast.success('Kikundi kimeongezwa, inasubiri idhini');
    }
    setShowAddGroup(false);
    e.target.reset();
  };

  const handleApproveGroup = (id) => {
    const updated = groups.map(g => g.id === id ? { ...g, status: 'Approved' } : g);
    setGroups(updated);
    localStorage.setItem('groups_list', JSON.stringify(updated));

    const updatedPending = pendingApprovals.filter(p => p.id !== id);
    setPendingApprovals(updatedPending);
    localStorage.setItem('pending_approvals', JSON.stringify(updatedPending));

    toast.success('Kikundi kimeidhinishwa');
  };

  const handleRejectGroup = (id) => {
    const updated = groups.filter(g => g.id !== id);
    setGroups(updated);
    localStorage.setItem('groups_list', JSON.stringify(updated));

    const updatedPending = pendingApprovals.filter(p => p.id !== id);
    setPendingApprovals(updatedPending);
    localStorage.setItem('pending_approvals', JSON.stringify(updatedPending));

    toast.success('Kikundi kimekataliwa');
  };

  const handleDeleteGroup = (id) => {
    const updated = groups.filter(g => g.id !== id);
    setGroups(updated);
    localStorage.setItem('groups_list', JSON.stringify(updated));
    toast.success('Kikundi kimefutwa');
  };

  // Role Management
  const handleAddRole = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    if (editingRole) {
      const updated = roles.map(r => r.id === editingRole.id ? {
        ...r,
        name: formData.get('name'),
        description: formData.get('description'),
        permissions: JSON.parse(formData.get('permissions') || '[]'),
        status: formData.get('status')
      } : r);
      setRoles(updated);
      localStorage.setItem('roles_list', JSON.stringify(updated));
      toast.success('Jukumu limehariri');
      setEditingRole(null);
    } else {
      const newRole = {
        id: Date.now(),
        name: formData.get('name'),
        description: formData.get('description'),
        permissions: JSON.parse(formData.get('permissions') || '[]'),
        status: 'Pending',
        createdDate: new Date().toISOString().split('T')[0]
      };
      const updated = [...roles, newRole];
      setRoles(updated);
      localStorage.setItem('roles_list', JSON.stringify(updated));

      // Add to pending approvals
      const newPending = {
        id: newRole.id,
        type: 'role',
        name: newRole.name,
        createdDate: new Date().toLocaleString(),
        status: 'pending'
      };
      const updatedPending = [...pendingApprovals, newPending];
      setPendingApprovals(updatedPending);
      localStorage.setItem('pending_approvals', JSON.stringify(updatedPending));

      toast.success('Jukumu limeongezwa, inasubiri idhini');
    }
    setShowAddRole(false);
    e.target.reset();
  };

  const handleApproveRole = (id) => {
    const updated = roles.map(r => r.id === id ? { ...r, status: 'Approved' } : r);
    setRoles(updated);
    localStorage.setItem('roles_list', JSON.stringify(updated));

    const updatedPending = pendingApprovals.filter(p => p.id !== id);
    setPendingApprovals(updatedPending);
    localStorage.setItem('pending_approvals', JSON.stringify(updatedPending));

    toast.success('Jukumu limeidihinishwa');
  };

  const handleRejectRole = (id) => {
    const updated = roles.filter(r => r.id !== id);
    setRoles(updated);
    localStorage.setItem('roles_list', JSON.stringify(updated));

    const updatedPending = pendingApprovals.filter(p => p.id !== id);
    setPendingApprovals(updatedPending);
    localStorage.setItem('pending_approvals', JSON.stringify(updatedPending));

    toast.success('Jukumu limekataliwa');
  };

  const handleDeleteRole = (id) => {
    const updated = roles.filter(r => r.id !== id);
    setRoles(updated);
    localStorage.setItem('roles_list', JSON.stringify(updated));
    toast.success('Jukumu limefutwa');
  };

  const approvedCount = [...groups, ...roles].filter(i => i.status === 'Approved').length;
  const pendingCount = pendingApprovals.filter(p => p.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard ya Mzee wa Kanisa</h1>
          <p className="text-indigo-300">Idhinisha vikundi, majukumu na majukumu</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-300 text-sm font-medium">Vikundi</p>
                <p className="text-3xl font-bold text-white">{groups.length}</p>
              </div>
              <Users className="h-10 w-10 text-blue-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm font-medium">Majukumu</p>
                <p className="text-3xl font-bold text-white">{roles.length}</p>
              </div>
              <Shield className="h-10 w-10 text-purple-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-300 text-sm font-medium">Iliyoidhinishwa</p>
                <p className="text-3xl font-bold text-white">{approvedCount}</p>
              </div>
              <CheckCircle className="h-10 w-10 text-green-400 opacity-50" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border-orange-400/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-300 text-sm font-medium">Inasubiri Idhini</p>
                <p className="text-3xl font-bold text-white">{pendingCount}</p>
              </div>
              <AlertCircle className="h-10 w-10 text-orange-400 opacity-50" />
            </div>
          </Card>
        </div>

        {/* Pending Approvals */}
        {pendingCount > 0 && (
          <Card className="mb-8 bg-orange-500/10 border-orange-400/30">
            <h2 className="text-2xl font-bold text-orange-300 mb-4 flex items-center gap-2">
              <AlertCircle className="h-6 w-6" /> Inasubiri Idhini ({pendingCount})
            </h2>
            <div className="space-y-3">
              {pendingApprovals.filter(p => p.status === 'pending').map(pending => (
                <div key={pending.id} className="bg-white/5 border border-orange-400/30 rounded-lg p-4 flex justify-between items-center">
                  <div>
                    <p className="text-white font-semibold">{pending.name}</p>
                    <p className="text-orange-300 text-sm">{pending.type === 'group' ? 'Kikundi' : 'Jukumu'} - {pending.createdDate}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => pending.type === 'group' 
                        ? handleApproveGroup(pending.id)
                        : handleApproveRole(pending.id)
                      }
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm"
                    >
                      Idhinisha
                    </Button>
                    <Button
                      onClick={() => pending.type === 'group'
                        ? handleRejectGroup(pending.id)
                        : handleRejectRole(pending.id)
                      }
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm"
                    >
                      Kataa
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Button
            onClick={() => {
              setEditingGroup(null);
              setShowAddGroup(true);
            }}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="h-5 w-5" /> Ongeza Kikundi
          </Button>

          <Button
            onClick={() => {
              setEditingRole(null);
              setShowAddRole(true);
            }}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="h-5 w-5" /> Ongeza Jukumu
          </Button>
        </div>

        {/* Groups Section */}
        <Card className="mb-8 bg-white/5 border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">Vikundi ({groups.length})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-4 py-3 text-left">Jina</th>
                  <th className="px-4 py-3 text-left">Kiongozaji</th>
                  <th className="px-4 py-3 text-left">Hali</th>
                  <th className="px-4 py-3 text-left">Tarehe</th>
                  <th className="px-4 py-3 text-center">Vitendo</th>
                </tr>
              </thead>
              <tbody>
                {groups.map(group => (
                  <tr key={group.id} className="border-t border-white/10 hover:bg-white/5">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-semibold">{group.name}</p>
                        <p className="text-sm text-gray-400">{group.description}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">{group.leader}</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        group.status === 'Approved'
                          ? 'bg-green-500/20 text-green-300'
                          : 'bg-orange-500/20 text-orange-300'
                      }`}>
                        {group.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">{group.createdDate}</td>
                    <td className="px-4 py-3 text-center flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setEditingGroup(group);
                          setShowAddGroup(true);
                        }}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteGroup(group.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Roles Section */}
        <Card className="bg-white/5 border-white/10">
          <h2 className="text-2xl font-bold text-white mb-4">Majukumu ({roles.length})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-4 py-3 text-left">Jina</th>
                  <th className="px-4 py-3 text-left">Maelezo</th>
                  <th className="px-4 py-3 text-left">Hali</th>
                  <th className="px-4 py-3 text-left">Tarehe</th>
                  <th className="px-4 py-3 text-center">Vitendo</th>
                </tr>
              </thead>
              <tbody>
                {roles.map(role => (
                  <tr key={role.id} className="border-t border-white/10 hover:bg-white/5">
                    <td className="px-4 py-3">
                      <p className="font-semibold">{role.name}</p>
                    </td>
                    <td className="px-4 py-3 text-sm">{role.description}</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        role.status === 'Approved'
                          ? 'bg-green-500/20 text-green-300'
                          : 'bg-orange-500/20 text-orange-300'
                      }`}>
                        {role.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">{role.createdDate}</td>
                    <td className="px-4 py-3 text-center flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setEditingRole(role);
                          setShowAddRole(true);
                        }}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteRole(role.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Add/Edit Group Modal */}
      {showAddGroup && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md bg-slate-800 border-white/10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">
                {editingGroup ? 'Hariri Kikundi' : 'Ongeza Kikundi Kipya'}
              </h3>
              <button onClick={() => {
                setShowAddGroup(false);
                setEditingGroup(null);
              }} className="text-gray-400 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleAddGroup} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Jina la Kikundi"
                defaultValue={editingGroup?.name}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <textarea
                name="description"
                placeholder="Maelezo ya Kikundi"
                defaultValue={editingGroup?.description}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
              />
              <input
                type="text"
                name="leader"
                placeholder="Jina la Kiongozaji"
                defaultValue={editingGroup?.leader}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <select
                name="status"
                defaultValue={editingGroup?.status || 'Pending'}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              >
                <option value="Pending" className="bg-slate-800">Inasubiri</option>
                <option value="Approved" className="bg-slate-800">Iliyoidhinishwa</option>
                <option value="Rejected" className="bg-slate-800">Iliyokataliwa</option>
              </select>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded-lg">
                  {editingGroup ? 'Sasisha' : 'Ongeza'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowAddGroup(false);
                    setEditingGroup(null);
                  }}
                  className="flex-1 py-2 bg-gray-600 text-white rounded-lg"
                >
                  Funga
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Add/Edit Role Modal */}
      {showAddRole && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md bg-slate-800 border-white/10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">
                {editingRole ? 'Hariri Jukumu' : 'Ongeza Jukumu Kipya'}
              </h3>
              <button onClick={() => {
                setShowAddRole(false);
                setEditingRole(null);
              }} className="text-gray-400 hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleAddRole} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Jina la Jukumu"
                defaultValue={editingRole?.name}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                required
              />
              <textarea
                name="description"
                placeholder="Maelezo ya Jukumu"
                defaultValue={editingRole?.description}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
              />
              <textarea
                name="permissions"
                placeholder='Ruhusu (JSON array e.g., ["read","create","update"])'
                defaultValue={editingRole?.permissions ? JSON.stringify(editingRole.permissions) : '["read"]'}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 font-mono text-sm"
              />
              <select
                name="status"
                defaultValue={editingRole?.status || 'Pending'}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              >
                <option value="Pending" className="bg-slate-800">Inasubiri</option>
                <option value="Approved" className="bg-slate-800">Iliyoidhinishwa</option>
                <option value="Rejected" className="bg-slate-800">Iliyokataliwa</option>
              </select>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1 py-2 bg-purple-600 text-white rounded-lg">
                  {editingRole ? 'Sasisha' : 'Ongeza'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowAddRole(false);
                    setEditingRole(null);
                  }}
                  className="flex-1 py-2 bg-gray-600 text-white rounded-lg"
                >
                  Funga
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default MzeeWaKanisaDashboard;
