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
import { truncateTables } from '../utils';
import { User } from '../../entities/User';

describe('POST /auth/register', () => {
  let connection: DataSource;

  beforeAll(async () => {
    // Initialize the database connection before running the tests
    connection = await AppDataSource.initialize();
  });
  beforeEach(async () => {
    // database truncate
    await truncateTables(connection);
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
  });

  describe('Given missing fields', () => {});
});
