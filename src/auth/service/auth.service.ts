// src/auth/service/auth.service.ts
// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { JwtService } from '@nestjs/jwt';
// import { EventEmitter2 } from '@nestjs/event-emitter';
// import { UsersService } from '../../users/service/users.service';

// @Injectable()
// export class AuthService {
//   constructor(
//     private readonly usersService: UsersService,
//     private readonly jwt: JwtService,
//     private readonly events: EventEmitter2,
//   ) {}

//   async register(username: string, password: string) {
//     const user = await this.usersService.createUser(username, password);

//     this.events.emit('user.registered', {
//       id: user.id,
//       username: user.username,
//     });

//     return user;
//   }

//   async login(username: string, password: string) {
//     const user = await this.usersService.findByUsername(username);
//     if (!user) throw new UnauthorizedException('Identifiants invalides');

//     const ok = await this.usersService.verifyPassword(password, user.passwordHash);
//     if (!ok) throw new UnauthorizedException('Identifiants invalides');

//     const token = await this.jwt.signAsync({ sub: user.id, username: user.username });
//     return { token };
//   }
// }




import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { UsersService } from '../../users/service/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwt: JwtService,
    private readonly events: EventEmitter2,
  ) {}

  async register(username: string, password: string) {
    const user = await this.usersService.createUser(username, password);

    this.events.emit('user.registered', {
      id: user.id,
      username: user.username,
    });

    // ✅ Option 1: juste retourner l'utilisateur (comme tu fais)
    return user;

    // ✅ Option 2 (si tu veux retourner direct un token à l’inscription) :
    // const payload = { sub: user.id, username: user.username };
    // const access_token = await this.jwt.signAsync(payload);
    // return { user, access_token };
  }

  async login(username: string, password: string) {
    const user = await this.usersService.findByUsername(username);
    if (!user) throw new UnauthorizedException('Identifiants invalides');

    const ok = await this.usersService.verifyPassword(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Identifiants invalides');

    const payload = { sub: user.id, username: user.username };

    // ✅ standard Nest : access_token
    const access_token = await this.jwt.signAsync(payload);

    return { access_token };
  }
}