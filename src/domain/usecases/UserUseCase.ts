import type { User, CreateUserRequest, UpdateUserRequest } from '../entities/User';
import type { UserRepository } from '../repositories/UserRepository';

export class UserUseCase {
  private userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  async getAllUsers(): Promise<User[]> {
    return this.userRepository.getAll();
  }

  async getUserById(id: string): Promise<User | null> {
    return this.userRepository.getById(id);
  }

  async createUser(userData: CreateUserRequest): Promise<User> {
    return this.userRepository.create(userData);
  }

  async updateUser(userData: UpdateUserRequest): Promise<User> {
    return this.userRepository.update(userData);
  }

  async deleteUser(id: string): Promise<void> {
    return this.userRepository.delete(id);
  }
} 