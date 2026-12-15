import { DataSource } from 'typeorm';
import logger from '../../config/logger';

export const truncateTables = async (connection: DataSource) => {
  const entities = connection.entityMetadatas;

  for (const entity of entities) {
    const repository = connection.getRepository(entity.name);
    await repository.clear(); // This will truncate the table associated with the entity
  }
};

export const isJwt = (token: string | null): boolean => {
  if (!token) {
    return false;
  }

  const parts = token.split('.');

  if (parts.length !== 3) {
    return false;
  }

  try {
    parts.forEach((part) => {
      Buffer.from(part, 'base64').toString('utf-8');
    });
    return true;
  } catch (e) {
    logger.error('Invalid JWT token:', e);
    return false;
  }
};
