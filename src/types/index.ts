import type { Request } from 'express';

export interface IUserService {
  create(user: UserData): Promise<UserData>;
}

export interface UserData {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface UserRequest extends Request {
  body: UserData;
}

export enum UserRole {
  CUSTOMER = 'customer',
  ADMIN = 'admin',
}
