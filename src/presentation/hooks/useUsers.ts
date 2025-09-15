import { useState, useEffect, useCallback, useMemo } from 'react';
import type { User, CreateUserRequest, UpdateUserRequest } from '../../domain/entities/User';
import { UserUseCase } from '../../domain/usecases/UserUseCase';
import { UserApi } from '../../infrastructure/api/UserApi';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const userRepository = useMemo(() => new UserApi(), []);
  const userUseCase = useMemo(() => new UserUseCase(userRepository), [userRepository]);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userUseCase.getAllUsers();
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [userUseCase]);

  const createUser = async (userData: CreateUserRequest) => {
    setLoading(true);
    setError(null);
    try {
      const newUser = await userUseCase.createUser(userData);
      setUsers(prev => [...prev, newUser]);
      return newUser;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (userData: UpdateUserRequest) => {
    setLoading(true);
    setError(null);
    try {
      const updatedUser = await userUseCase.updateUser(userData);
      setUsers(prev => prev.map(user => 
        user.id === updatedUser.id ? updatedUser : user
      ));
      return updatedUser;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await userUseCase.deleteUser(id);
      setUsers(prev => prev.filter(user => user.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    loading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  };
}; 