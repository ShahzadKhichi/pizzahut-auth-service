import type { Repository } from 'typeorm';
import { AppDataSource } from '../config/data-source';
import { User } from '../entities/User';
import type { IUserService, UserData } from '../types';
import creatHttpError from 'http-errors';
import type { Logger } from 'winston';

export class UserService implements IUserService {
  userRepository: Repository<User>;
  logger: Logger;

  constructor(userRepository: Repository<User>, logger: Logger) {
    this.userRepository = userRepository;
    this.logger = logger;
  }
  async create(user: UserData) {
    try {
      const userRepository = AppDataSource.getRepository(User);
      const newUser = await userRepository.save(user);
      return newUser;
    } catch (err) {
      this.logger.debug(err);
      const error = creatHttpError(500, 'Failed to save in user in database');
      throw error;
    }
  }
}
