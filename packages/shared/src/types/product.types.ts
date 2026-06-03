import { ProductCategory, ProductCondition, ProductStatus } from '../enums/product.enum';

export interface ProductImage {
  id: string;
  url: string;
  altText?: string;
  order: number;
}

export interface ProductOwner {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface Product {
  id: string;
  title: string;
  description?: string;
  price: number;
  category: ProductCategory;
  condition: ProductCondition;
  status: ProductStatus;
  owner: ProductOwner;
  location?: string;
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedProducts {
  data: Product[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
