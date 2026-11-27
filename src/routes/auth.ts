import express from 'express';
import type { Request, Response } from 'express';
import { AuthController } from '../controller/AuthController';
import { UserService } from '../services/UserService';
import type { IUserService } from '../types';
import { AppDataSource } from '../config/data-source';
import { User } from '../entities/User';
import logger from '../config/logger';

import registerValidators from '../validators/register-validator';

const router = express.Router();
const userRepository = AppDataSource.getRepository(User);
const userService: IUserService = new UserService(userRepository, logger);

const authController = new AuthController(userService, logger);

router.post('/register', registerValidators, (req: Request, res: Response) =>
  authController.register(req, res),
);

export default router;
