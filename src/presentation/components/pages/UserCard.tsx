import React from 'react';
import { Button } from '../shared/Button';
import type { User } from '../../../domain/entities/User';

interface UserCardProps {
  user: User;
  onEdit?: (user: User) => void;
  onDelete?: (id: string) => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, onEdit, onDelete }) => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:transform hover:-translate-y-2 transition-all duration-300">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <img 
            src={user.avatar || `https://i.pravatar.cc/150?u=${user.id}`} 
            alt={user.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-white truncate">
            {user.name}
          </h3>
          <p className="text-gray-200 text-sm truncate">
            {user.email}
          </p>
          <div className="flex space-x-4 mt-2 text-xs text-gray-300">
            <span>Created: {user.createdAt.toLocaleDateString()}</span>
            <span>Updated: {user.updatedAt.toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="flex space-x-2">
          {onEdit && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onEdit(user)}
              aria-label="Edit user"
            >
              Edit
            </Button>
          )}
          {onDelete && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => onDelete(user.id)}
              aria-label="Delete user"
            >
              Delete
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}; 