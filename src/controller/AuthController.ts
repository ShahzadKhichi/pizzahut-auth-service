import type { Response } from 'express';
import type { IUserService, UserRequest } from '../types';

export class AuthController {
  userService: IUserService;

  constructor(userService: IUserService) {
    this.userService = userService;
  }
  async register(req: UserRequest, res: Response) {
    await this.userService.create(req.body);
    res.status(201).json({ message: 'User registered successfully' });
  }
}
