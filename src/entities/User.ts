import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { UserRole } from '../types';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;
  @Column('varchar')
  firstName: string;
  @Column('varchar')
  lastName: string;
  @Column('varchar', { unique: true })
  email: string;
  @Column('varchar')
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.CUSTOMER,
  })
  role: UserRole;
}
