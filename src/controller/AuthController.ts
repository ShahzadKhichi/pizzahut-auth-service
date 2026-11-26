import type { Response } from 'express';
import { type IUserService, type UserRequest } from '../types';
import type { Logger } from 'winston';
import bcrypt from 'bcrypt';

export class AuthController {
  userService: IUserService;
  logger: Logger;

  constructor(userService: IUserService, logger: Logger) {
    this.userService = userService;
    this.logger = logger;
  }
  async register(req: UserRequest, res: Response) {
    const { firstName, lastName, email, password } = req.body;
    this.logger.debug('new user request', {
      firstName,
      lastName,
      email,
      password: '*******',
    });
    //salts rounds
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const user = await this.userService.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });
    this.logger.info('User has been registered', { id: user.id });
    res.status(201).json({
      id: user.id,
      message: 'User registered successfully',
    });
  }
}
