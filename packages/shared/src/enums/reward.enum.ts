export const RewardType = {
  DISCOUNT_PERCENT: 'DISCOUNT_PERCENT',
  DISCOUNT_FIXED: 'DISCOUNT_FIXED',
  DONATION: 'DONATION',
  FREE_SERVICE: 'FREE_SERVICE',
  BADGE: 'BADGE',
} as const;

export type RewardType = (typeof RewardType)[keyof typeof RewardType];

export const RewardStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  SOLD_OUT: 'SOLD_OUT',
} as const;

export type RewardStatus = (typeof RewardStatus)[keyof typeof RewardStatus];

export const RedemptionStatus = {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  EXPIRED: 'EXPIRED',
} as const;

export type RedemptionStatus =
  (typeof RedemptionStatus)[keyof typeof RedemptionStatus];

export const TransactionType = {
  EARNED: 'EARNED',
  REDEEMED: 'REDEEMED',
  DONATED: 'DONATED',
  EXPIRED: 'EXPIRED',
} as const;

export type TransactionType = (typeof TransactionType)[keyof typeof TransactionType];
