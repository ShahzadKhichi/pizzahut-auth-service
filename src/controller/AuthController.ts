import type { Response } from 'express';
import { type IUserService, type UserRequest } from '../types';
import type { Logger } from 'winston';
import bcrypt from 'bcrypt';
import { validationResult } from 'express-validator';
import createHttpError from 'http-errors';
// import createHttpError from 'http-errors';

export class AuthController {
  userService: IUserService;
  logger: Logger;

  constructor(userService: IUserService, logger: Logger) {
    this.userService = userService;
    this.logger = logger;
  }
  async register(req: UserRequest, res: Response) {
    // if(!email)
    // {
    //   const err=createHttpError(400,"Email is required")
    //   throw err;
    // }
    const result = validationResult(req);
    if (!result.isEmpty()) {
      throw createHttpError(400, { errors: result.array() });
    }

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

    const accessToken = 'aslgjkapsoij';
    const refreshToken = 'aslgjkapsoij';
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000, // 1 day in milliseconds
    });
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
    });

    res.status(201).json({
      id: user.id,
      message: 'User registered successfully',
    });
  }
}
