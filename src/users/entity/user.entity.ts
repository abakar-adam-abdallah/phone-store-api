// src/users/entity/user.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { Role } from '../../common/roles/roles';


@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  passwordHash: string;

  // Bitmask des rôles (par défaut USER = 1)
  @Column({ type: 'int', default: Role.USER })
  roleMask: number;

  @CreateDateColumn()
  createdAt: Date;
}
