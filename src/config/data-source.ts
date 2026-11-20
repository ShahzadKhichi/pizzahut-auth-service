import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../entities/User';

import { Config } from './index';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: Config.DB_HOST ?? 'localhost',
  port: parseInt(Config.DB_PORT ?? '5432'),
  username: Config.DB_USERNAME ?? 'root',
  password: Config.DB_PASS ?? 'root',
  database: Config.DB_NAME ?? 'root',
  //don't use this in production, use migrations instead
  synchronize:
    Config.NODE_ENV === 'dev' || Config.NODE_ENV === 'test' ? true : false,
  logging: false,
  entities: [User],
  migrations: [],
  subscribers: [],
});
