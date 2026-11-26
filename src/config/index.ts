import { config } from 'dotenv';
import path from 'path';

config({
  path: path.join(import.meta.dirname, `../../.env.${process.env.NODE_ENV}`),
  quiet: true,
});

const { PORT, DB_HOST, DB_USERNAME, DB_PASS, DB_NAME, DB_PORT } = process.env;
export const Config = {
  PORT,
  DB_HOST,
  DB_USERNAME,
  DB_PASS,
  DB_NAME,
  DB_PORT,
  NODE_ENV: process.env.NODE_ENV,
};
