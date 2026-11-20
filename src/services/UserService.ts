import { AppDataSource } from '../config/data-source';
import { User } from '../entities/User';
import type { IUserService, UserData } from '../types';

export class UserService implements IUserService {
  async create(user: UserData) {
    const userRepository = AppDataSource.getRepository(User);
    const newUser = await userRepository.save(user);

    return newUser;
  }
}
