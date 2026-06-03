import { TransactionType, RewardType, RewardStatus, RedemptionStatus } from '../enums/reward.enum';

export interface GreenPointBalance {
  balance: number;
  totalEarned: number;
  totalRedeemed: number;
}

export interface GreenPointTransaction {
  id: string;
  type: TransactionType;
  amount: number;
  balanceAfter: number;
  reason: string;
  projectId?: string;
  createdAt: string;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  type: RewardType;
  discountPercent?: number;
  discountFixed?: number;
  pointsCost: number;
  status: RewardStatus;
  stock?: number;
  expiresAt?: string;
}

export interface RewardRedemption {
  id: string;
  reward: Pick<Reward, 'id' | 'name' | 'type'>;
  status: RedemptionStatus;
  redemptionCode?: string;
  usedAt?: string;
  expiresAt?: string;
  redeemedAt: string;
}
