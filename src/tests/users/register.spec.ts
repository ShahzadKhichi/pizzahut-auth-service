import {
  beforeAll,
  beforeEach,
  afterAll,
  describe,
  expect,
  it,
} from '@jest/globals';
import request from 'supertest';
import app from '../../app';
import { DataSource } from 'typeorm';
import { AppDataSource } from '../../config/data-source';
import { User } from '../../entities/User';
import { UserRole, type UserData } from '../../types';
import { isJwt } from '../utils';

describe('POST /auth/register', () => {
  let connection: DataSource;

  beforeAll(async () => {
    // Initialize the database connection before running the tests
    connection = await AppDataSource.initialize();
  });
  beforeEach(async () => {
    // database truncate
    await connection.dropDatabase();
    await connection.synchronize();
  });

  afterAll(async () => {
    // Close the database connection after running the tests
    await connection.destroy();
  });

  describe('Given all fields', () => {
    it('should return 201', async () => {
      //AAA

      //Arrange
      const user = {
        firstName: 'Shahzad',
        lastName: 'Khichi',
        email: 'shahzad@khichi.com',
        password: 'password123',
      };
      //Act
      const response = await request(app).post('/auth/register').send(user);
      //Assert
      expect(response.status).toBe(201);
    });

    it('should return a valid json', async () => {
      //AAA

      //Arrange
      const user = {
        firstName: 'Shahzad',
        lastName: 'Khichi',
        email: 'shahzad@khichi.com',
        password: 'password123',
      };
      //Act
      const response = await request(app).post('/auth/register').send(user);

      //Assert
      expect(response.headers['content-type']).toMatch(/json/);
    });

    it('should persist user in database', async () => {
      //AAA

      //Arrange
      const user = {
        firstName: 'Shahzad',
        lastName: 'Khichi',
        email: 'shahzad@khichi.com',
        password: 'password123',
      };
      //Act
      await request(app).post('/auth/register').send(user);

      //Assert

      const userRepository = connection.getRepository(User);
      const users = await userRepository.find();
      expect(users).toHaveLength(1);
    });

    it('should return an id ', async () => {
      //AAA

      //Arrange
      const user = {
        firstName: 'Shahzad',
        lastName: 'Khichi',
        email: 'shahzad@khichi.com',
        password: 'password123',
      };
      //Act
      await request(app).post('/auth/register').send(user);

      //Assert

      const userRepository = connection.getRepository(User);
      const users: UserData[] = await userRepository.find();
      expect(users[0]?.id).toBeDefined();
    });

    it('should assign a customer role', async () => {
      //AAA

      //Arrange
      const user = {
        firstName: 'Shahzad',
        lastName: 'Khichi',
        email: 'shahzad@khichi.com',
        password: 'password123',
      };
      //Act
      await request(app).post('/auth/register').send(user);

      //Assert

      const userRepository = connection.getRepository(User);
      const users: UserData[] = await userRepository.find();
      expect(users[0]).toHaveProperty('role');
      expect(users[0]?.role).toBe(UserRole.CUSTOMER);
    });

    it('should store a hashed password', async () => {
      const user = {
        firstName: 'Shahzad',
        lastName: 'Khichi',
        email: 'shahzad@khichi.com',
        password: 'password123',
      };
      //Act
      await request(app).post('/auth/register').send(user);

      const userRepository = connection.getRepository(User);
      const users: UserData[] = await userRepository.find();

      //Assert
      // console.log(users[0]?.password);
      // if(users[0]?.password)
      // users[0].password="123";
      expect(users[0]?.password).not.toBe(user.password);
      expect(users[0]?.password).toHaveLength(60);
    });

    it('should return status code of 400 if email is already present', async () => {
      //arrange
      const user: UserData = {
        firstName: 'Shahzad',
        lastName: 'Khichi',
        email: 'shahzad@khichi.com',
        password: 'password123',
        role: UserRole.CUSTOMER,
      };

      const userRepository = connection.getRepository(User);

      await userRepository.save({ ...user, role: UserRole.CUSTOMER });

      //Act

      const response = await request(app).post('/auth/register').send(user);
      //Assert
      expect(response.statusCode).toBe(400);
    });

    it('should return access token and refresh token in cookies', async () => {
      //arrange
      const user: UserData = {
        firstName: 'Shahzad',
        lastName: 'Khichi',
        email: 'shahzad@khichi.com',
        password: 'password123',
      };
      interface Headers {
        'set-cookie'?: string[];
      }
      let accessToken = null;
      let refreshToken = null;
      //Act
      const response = await request(app).post('/auth/register').send(user);
      //Assert
      const cookies = (response.headers as Headers)['set-cookie'] || [];
      cookies.forEach((cookie) => {
        if (cookie.startsWith('accessToken=')) {
          accessToken = cookie.split(';')[0]?.split('=')[1] ?? '';
        } else if (cookie.startsWith('refreshToken=')) {
          refreshToken = cookie.split(';')[0]?.split('=')[1];
        }
      });
      expect(accessToken).not.toBeNull();
      expect(refreshToken).not.toBeNull();

      expect(isJwt(accessToken)).toBe(true);
      expect(isJwt(refreshToken)).toBe(true);
    });
  });

  describe('Given missing fields', () => {
    it('should return 400 status code if email is missing', async () => {
      //arrange
      const user: UserData = {
        firstName: 'Shahzad',
        lastName: 'Khichi',
        email: '',
        password: 'password123',
      };
      //Act
      const response = await request(app).post('/auth/register').send(user);
      //Assert
      expect(response.statusCode).toBe(400);
    });
  });

  describe('Given fields are not in proper format', () => {
    it('should trim the email field', async () => {
      //arrange
      const user: UserData = {
        firstName: 'Shahzad',
        lastName: 'Khichi',
        email: '  shahzadkhichi.com ',
        password: 'password123',
      };
      //Act
      await request(app).post('/auth/register').send(user);
      const userRepository = connection.getRepository(User);
      const new_user: UserData | null = await userRepository.findOne({
        where: { email: user.email.trim() },
      });
      //Assert

      console.log(new_user);

      expect(new_user).toBeTruthy();
    });
  });
});
