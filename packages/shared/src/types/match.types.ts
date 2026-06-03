import { MatchStatus } from '../enums/match.enum';
import { Product } from './product.types';
import { User } from './user.types';

export interface Match {
  id: string;
  product: Pick<Product, 'id' | 'title' | 'images'>;
  consumer: Pick<User, 'id' | 'name' | 'avatarUrl'>;
  professional: Pick<User, 'id' | 'name' | 'avatarUrl'>;
  status: MatchStatus;
  conversationId?: string;
  projectId?: string;
  matchedAt: string;
}

export interface SwipeFeedItem {
  type: 'PRODUCT' | 'PROFESSIONAL';
  product?: Product;
  professional?: User;
}
