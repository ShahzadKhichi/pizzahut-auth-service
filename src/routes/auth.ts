import express from 'express';
import { AuthController } from '../controller/AuthController';
import { UserService } from '../services/UserService';
import type { IUserService } from '../types';

const router = express.Router();

const userService: IUserService = new UserService();

const authController = new AuthController(userService);

router.post('/register', (req, res) => authController.register(req, res));

export default router;
