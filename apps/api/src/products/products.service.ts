import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductFiltersDto, buildPaginationMeta } from '@refashion/shared';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters: ProductFiltersDto) {
    const where = {
      status: 'ACTIVE' as const,
      ...(filters.category && { category: filters.category }),
      ...(filters.condition && { condition: filters.condition }),
      ...(filters.ownerId && { ownerId: filters.ownerId }),
      ...(filters.priceMin !== undefined || filters.priceMax !== undefined
        ? {
            price: {
              ...(filters.priceMin !== undefined && { gte: filters.priceMin }),
              ...(filters.priceMax !== undefined && { lte: filters.priceMax }),
            },
          }
        : {}),
    };

    const [total, items] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        include: {
          owner: { select: { id: true, name: true } },
          images: { orderBy: { order: 'asc' } },
        },
        orderBy: { [filters.sortBy]: filters.order },
        skip: (filters.page - 1) * filters.limit,
        take: filters.limit,
      }),
    ]);

    return {
      data: items.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description ?? undefined,
        price: Number(p.price),
        category: p.category,
        condition: p.condition,
        status: p.status,
        owner: { id: p.owner.id, name: p.owner.name },
        images: p.images.map((img) => ({
          id: img.id,
          url: img.url,
          altText: img.altText ?? undefined,
          order: img.order,
        })),
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      })),
      meta: buildPaginationMeta(total, filters.page, filters.limit),
    };
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        owner: { select: { id: true, name: true } },
        images: { orderBy: { order: 'asc' } },
      },
    });

    if (!product) throw new NotFoundException('Produto não encontrado');

    return {
      id: product.id,
      title: product.title,
      description: product.description ?? undefined,
      price: Number(product.price),
      category: product.category,
      condition: product.condition,
      status: product.status,
      owner: { id: product.owner.id, name: product.owner.name },
      images: product.images.map((img) => ({
        id: img.id,
        url: img.url,
        altText: img.altText ?? undefined,
        order: img.order,
      })),
      createdAt: product.createdAt.toISOString(),
      updatedAt: product.updatedAt.toISOString(),
    };
  }
}
