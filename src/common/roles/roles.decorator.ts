import { SetMetadata } from '@nestjs/common';

export const RequireRoles = (...roles: number[]) =>
  SetMetadata('roles', roles);
