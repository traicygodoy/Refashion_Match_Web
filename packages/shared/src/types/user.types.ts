import { RoleName, UserStatus } from '../enums/role.enum';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  roles: RoleName[];
}

export interface UserProfile {
  bio?: string;
  phone?: string;
  specialties: string[];
  portfolioUrl?: string;
  priceRangeMin?: number;
  priceRangeMax?: number;
  rating?: number;
  ratingCount: number;
}

export interface Address {
  id: string;
  label?: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  avatarUrl?: string;
  roles: RoleName[];
  profile?: UserProfile;
  createdAt: string;
  updatedAt: string;
}
