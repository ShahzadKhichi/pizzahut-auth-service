import { describe, expect, it } from '@jest/globals';
import request from 'supertest';
import app from '../../src/app';

describe('POST /auth/register', () => {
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
      const response = await request(app).post('/auth/register').send(user);

      //Assert
      expect(response.status).toBe(201);
    });
  });

  describe('Given missing fields', () => {});
});
