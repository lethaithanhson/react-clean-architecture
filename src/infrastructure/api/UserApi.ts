import type { User, CreateUserRequest, UpdateUserRequest } from '../../domain/entities/User';
import type { UserRepository } from '../../domain/repositories/UserRepository';

export class UserApi implements UserRepository {
  private baseUrl = 'https://jsonplaceholder.typicode.com/users';

  async getAll(): Promise<User[]> {
    try {
      const response = await fetch(this.baseUrl);
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      const data = await response.json();
      return data.map((user: { id: number; name: string; email: string }) => ({
        id: user.id.toString(),
        name: user.name,
        email: user.email,
        avatar: `https://i.pravatar.cc/150?u=${user.id}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      }));
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async getById(id: string): Promise<User | null> {
    try {
      const response = await fetch(`${this.baseUrl}/${id}`);
      if (!response.ok) {
        return null;
      }
      const user = await response.json();
      return {
        id: user.id.toString(),
        name: user.name,
        email: user.email,
        avatar: `https://i.pravatar.cc/150?u=${user.id}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    } catch (error) {
      console.error('Error fetching user:', error);
      return null;
    }
  }

  async create(user: CreateUserRequest): Promise<User> {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
      });
      if (!response.ok) {
        throw new Error('Failed to create user');
      }
      const createdUser = await response.json();
      return {
        id: createdUser.id.toString(),
        name: createdUser.name,
        email: createdUser.email,
        avatar: createdUser.avatar,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  async update(user: UpdateUserRequest): Promise<User> {
    try {
      const response = await fetch(`${this.baseUrl}/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
      });
      if (!response.ok) {
        throw new Error('Failed to update user');
      }
      const updatedUser = await response.json();
      return {
        id: updatedUser.id.toString(),
        name: updatedUser.name,
        email: updatedUser.email,
        avatar: updatedUser.avatar,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }

  async delete(id: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete user');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  }
} 