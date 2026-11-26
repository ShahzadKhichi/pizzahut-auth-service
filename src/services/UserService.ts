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
    const userRepository = AppDataSource.getRepository(User);
    const oldUser = await userRepository.findOne({
      where: { email: user.email },
    });
    if (oldUser) {
      const err = creatHttpError(400, 'Email already exist!');
      throw err;
    }
    const newUser = await userRepository.save(user);
    return newUser;
  }
}
