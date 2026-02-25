import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsersService } from '../../users/service/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly usersService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_SECRET || 'DEV_SECRET_CHANGE_ME',
    });
  }

  async validate(payload: any) {
    const user = await this.usersService.findByUsername(payload.username);
    if (!user) throw new UnauthorizedException();

    return {
      userId: user.id,
      username: user.username,
      roleMask: user.roleMask ?? 1, // 1 = USER par défaut
    };
  }
}
