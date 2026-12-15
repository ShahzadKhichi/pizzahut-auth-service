import path from 'path';
import fs from 'fs';
import type { Response } from 'express';
import { type IUserService, type UserRequest } from '../types';
import type { Logger } from 'winston';
import bcrypt from 'bcrypt';
import { validationResult } from 'express-validator';
import createHttpError from 'http-errors';
import { sign, type JwtPayload } from 'jsonwebtoken';
import logger from '../config/logger';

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
    let privateKey: Buffer;
    try {
      privateKey = fs.readFileSync(
        path.join(import.meta.dirname, '../../certs/private.pem'),
      );
    } catch (err) {
      logger.error('Error reading private key:', err);
      throw createHttpError(500, 'Private key not found');
      return;
    }
    const payload: JwtPayload = {
      sub: String(user.id),
      role: user.role,
    };

    const accessToken = sign(payload, privateKey, {
      algorithm: 'RS256',
      issuer: 'auth-servicer',
      expiresIn: '1d',
    });
    const refreshToken = sign(payload, privateKey, {
      algorithm: 'RS256',
      issuer: 'auth-servicer',
      expiresIn: '7d',
    });
    res.cookie('accessToken', accessToken, {
      domain: 'localhost',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000, // 1 day in milliseconds
    });
    res.cookie('refreshToken', refreshToken, {
      domain: 'localhost',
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
