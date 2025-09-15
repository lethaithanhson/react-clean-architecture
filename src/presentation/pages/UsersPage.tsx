import React, { useState } from 'react';
import { Button } from '../components/shared/Button';
import { UserForm } from '../components/pages/UserForm';
import { UserList } from '../components/pages/UserList';
import { useUsers } from '../hooks/useUsers';
import type { User, CreateUserRequest } from '../../domain/entities/User';

const UsersPage: React.FC = () => {
  const { users, loading, error, createUser, updateUser, deleteUser } = useUsers();
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleSubmit = async (userData: CreateUserRequest | Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (editingUser) {
        await updateUser({
          id: editingUser.id,
          ...userData,
        });
        setEditingUser(null);
      } else {
        await createUser(userData as CreateUserRequest);
      }
      setShowForm(false);
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  if (error) {
    return (
      <div className="bg-red-500/20 backdrop-blur-md border border-red-500/30 rounded-lg p-6 text-center">
        <div className="text-red-200 text-lg">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white">Users Management</h1>
        <Button 
          variant="primary"
          onClick={() => setShowForm(true)}
        >
          Add New User
        </Button>
      </div>

      {showForm && (
        <UserForm
          user={editingUser || undefined}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={loading}
        />
      )}

      <UserList
        users={users}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}; 

export default UsersPage;