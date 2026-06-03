export const RoleName = {
  CONSUMER: 'CONSUMER',
  DESIGNER: 'DESIGNER',
  SEAMSTRESS: 'SEAMSTRESS',
  ADMIN: 'ADMIN',
} as const;

export type RoleName = (typeof RoleName)[keyof typeof RoleName];

export const UserStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  BANNED: 'BANNED',
} as const;

export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
