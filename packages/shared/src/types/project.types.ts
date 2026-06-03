import { ProjectStatus } from '../enums/project.enum';
import { Product } from './product.types';
import { User } from './user.types';

export interface TransformationProject {
  id: string;
  product: Pick<Product, 'id' | 'title' | 'images'>;
  consumer: Pick<User, 'id' | 'name' | 'avatarUrl'>;
  professional: Pick<User, 'id' | 'name' | 'avatarUrl'>;
  status: ProjectStatus;
  title: string;
  description?: string;
  agreedPrice?: number;
  cancelReason?: string;
  startedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  createdAt: string;
  updatedAt: string;
}
