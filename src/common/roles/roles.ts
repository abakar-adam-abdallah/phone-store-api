// src/common/roles/roles.ts
export enum Role {
  USER = 1,       // 0001
  SELLER = 2,     // 0010
  ADMIN = 4,      // 0100
  SUPER_ADMIN = 8 // 1000
}

export const RolesBit = {
  add: (mask: number, role: number) => (mask | role),
  remove: (mask: number, role: number) => (mask & ~role),
  has: (mask: number, role: number) => ((mask & role) !== 0),
  hasAny: (mask: number, roles: number[]) => roles.some((r) => (mask & r) !== 0),
  hasAll: (mask: number, roles: number[]) => roles.every((r) => (mask & r) !== 0),
};
