// src/users/service/users.service.ts
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersRepository } from '../repository/users.repository';
import { Role, RolesBit } from '../../common/roles/roles';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepo: UsersRepository) {}

  async createUser(username: string, password: string) {
    const exists = await this.usersRepo.findByUsername(username);
    if (exists) throw new ConflictException('Username déjà utilisé');

    const passwordHash = await bcrypt.hash(password, 10);
    return this.usersRepo.createAndSave({
      username,
      passwordHash,
      roleMask: Role.USER,
    });
  }

  findByUsername(username: string) {
    return this.usersRepo.findByUsername(username);
  }

  verifyPassword(password: string, hash: string) {
    return bcrypt.compare(password, hash);
  }

  async addRole(username: string, role: Role) {
    const user = await this.usersRepo.findByUsername(username);
    if (!user) throw new NotFoundException('User introuvable');

    user.roleMask = RolesBit.add(user.roleMask ?? 0, role);
    return this.usersRepo.save(user);
  }

  async removeRole(username: string, role: Role) {
    const user = await this.usersRepo.findByUsername(username);
    if (!user) throw new NotFoundException('User introuvable');

    user.roleMask = RolesBit.remove(user.roleMask ?? 0, role);
    return this.usersRepo.save(user);
  }
}
