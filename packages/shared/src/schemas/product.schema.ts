import { z } from 'zod';
import { ProductCategory, ProductCondition } from '../enums/product.enum';

export const CreateProductSchema = z.object({
  title: z
    .string()
    .min(3, 'Título deve ter pelo menos 3 caracteres')
    .max(100, 'Título muito longo'),
  description: z.string().max(2000, 'Descrição muito longa').optional(),
  price: z
    .number({ invalid_type_error: 'Preço deve ser um número' })
    .positive('Preço deve ser positivo')
    .multipleOf(0.01, 'Preço deve ter no máximo 2 casas decimais'),
  category: z.nativeEnum(ProductCategory, {
    errorMap: () => ({ message: 'Categoria inválida' }),
  }),
  condition: z.nativeEnum(ProductCondition, {
    errorMap: () => ({ message: 'Condição inválida' }),
  }),
  addressId: z.string().uuid('ID de endereço inválido').optional(),
});

export type CreateProductDto = z.infer<typeof CreateProductSchema>;

export const UpdateProductSchema = CreateProductSchema.partial();
export type UpdateProductDto = z.infer<typeof UpdateProductSchema>;

export const ProductFiltersSchema = z.object({
  category: z.nativeEnum(ProductCategory).optional(),
  condition: z.nativeEnum(ProductCondition).optional(),
  state: z.string().max(2).optional(),
  priceMin: z.coerce.number().nonnegative().optional(),
  priceMax: z.coerce.number().nonnegative().optional(),
  ownerId: z.string().uuid().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sortBy: z.enum(['price', 'createdAt']).default('createdAt'),
  order: z.enum(['asc', 'desc']).default('desc'),
});

export type ProductFiltersDto = z.infer<typeof ProductFiltersSchema>;
