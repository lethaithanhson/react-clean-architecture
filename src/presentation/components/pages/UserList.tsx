import React from 'react';
import { UserCard } from './UserCard';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import type { User } from '../../../domain/entities/User';

interface UserListProps {
  users: User[];
  loading: boolean;
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
}

export const UserList: React.FC<UserListProps> = ({
  users,
  loading,
  onEdit,
  onDelete,
}) => {
  if (loading && users.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex items-center space-x-3">
          <LoadingSpinner size="lg" />
          <span className="text-white text-xl">Loading users...</span>
        </div>
      </div>
    );
  }

  if (users.length === 0 && !loading) {
    return (
      <div className="text-center py-12 bg-white/5 rounded-lg border-2 border-dashed border-white/20">
        <p className="text-gray-200 text-lg">No users found. Add your first user!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}; 