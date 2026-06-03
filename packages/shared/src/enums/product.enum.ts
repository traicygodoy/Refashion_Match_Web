export const ProductCategory = {
  JACKET: 'JACKET',
  SHIRT: 'SHIRT',
  DRESS: 'DRESS',
  PANTS: 'PANTS',
  SHOES: 'SHOES',
  ACCESSORY: 'ACCESSORY',
  OTHER: 'OTHER',
} as const;

export type ProductCategory = (typeof ProductCategory)[keyof typeof ProductCategory];

export const ProductCondition = {
  NEW: 'NEW',
  LIKE_NEW: 'LIKE_NEW',
  GOOD: 'GOOD',
  FAIR: 'FAIR',
} as const;

export type ProductCondition = (typeof ProductCondition)[keyof typeof ProductCondition];

export const ProductStatus = {
  ACTIVE: 'ACTIVE',
  SOLD: 'SOLD',
  PAUSED: 'PAUSED',
  REMOVED: 'REMOVED',
} as const;

export type ProductStatus = (typeof ProductStatus)[keyof typeof ProductStatus];
