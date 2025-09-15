import type { User, CreateUserRequest, UpdateUserRequest } from '../entities/User';

export interface UserRepository {
  getAll(): Promise<User[]>;
  getById(id: string): Promise<User | null>;
  create(user: CreateUserRequest): Promise<User>;
  update(user: UpdateUserRequest): Promise<User>;
  delete(id: string): Promise<void>;
} 