export const SwipeActionType = {
  LIKE: 'LIKE',
  PASS: 'PASS',
} as const;

export type SwipeActionType = (typeof SwipeActionType)[keyof typeof SwipeActionType];

export const MatchStatus = {
  ACTIVE: 'ACTIVE',
  CONVERTED: 'CONVERTED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
} as const;

export type MatchStatus = (typeof MatchStatus)[keyof typeof MatchStatus];

export const FavoriteTargetType = {
  PRODUCT: 'PRODUCT',
  PROFESSIONAL: 'PROFESSIONAL',
} as const;

export type FavoriteTargetType =
  (typeof FavoriteTargetType)[keyof typeof FavoriteTargetType];
