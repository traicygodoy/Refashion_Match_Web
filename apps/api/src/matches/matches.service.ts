import { Injectable, NotFoundException } from '@nestjs/common';
import { SwipeDto } from '@refashion/shared';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MatchesService {
  constructor(private readonly prisma: PrismaService) {}

  async feed(userId: string) {
    const swiped = await this.prisma.swipe.findMany({
      where: { actorId: userId, targetProductId: { not: null } },
      select: { targetProductId: true },
    });

    const excludeIds = swiped
      .map((s) => s.targetProductId)
      .filter((id): id is string => id !== null);

    const products = await this.prisma.product.findMany({
      where: {
        status: 'ACTIVE',
        ownerId: { not: userId },
        ...(excludeIds.length > 0 && { id: { notIn: excludeIds } }),
      },
      include: {
        owner: { select: { id: true, name: true } },
        images: { orderBy: { order: 'asc' }, take: 1 },
      },
      take: 10,
      orderBy: { createdAt: 'desc' },
    });

    return products.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description ?? undefined,
      price: Number(p.price),
      category: p.category,
      condition: p.condition,
      owner: { id: p.owner.id, name: p.owner.name },
      image: p.images[0]
        ? { url: p.images[0].url, altText: p.images[0].altText ?? undefined }
        : null,
    }));
  }

  async swipe(userId: string, dto: SwipeDto) {
    if (dto.targetProductId) {
      const product = await this.prisma.product.findUnique({
        where: { id: dto.targetProductId },
        select: { id: true },
      });
      if (!product) throw new NotFoundException('Produto não encontrado');
    }

    if (dto.targetUserId) {
      const user = await this.prisma.user.findUnique({
        where: { id: dto.targetUserId },
        select: { id: true },
      });
      if (!user) throw new NotFoundException('Usuário não encontrado');
    }

    const existing = await this.prisma.swipe.findFirst({
      where: {
        actorId: userId,
        ...(dto.targetProductId && { targetProductId: dto.targetProductId }),
        ...(dto.targetUserId && { targetUserId: dto.targetUserId }),
      },
    });

    if (existing) {
      return { swipeId: existing.id, action: existing.action, alreadySwiped: true, matched: false };
    }

    const swipe = await this.prisma.swipe.create({
      data: {
        actorId: userId,
        targetProductId: dto.targetProductId,
        targetUserId: dto.targetUserId,
        forProductId: dto.forProductId,
        action: dto.action,
      },
    });

    let matched = false;

    if (dto.action === 'LIKE') {
      if (dto.targetProductId) {
        matched = await this.tryCreateMatchFromProfSwipe(
          dto.targetProductId,
          userId,
          swipe.id,
        );
      } else if (dto.targetUserId && dto.forProductId) {
        matched = await this.tryCreateMatchFromConsumerSwipe(
          dto.forProductId,
          userId,
          dto.targetUserId,
          swipe.id,
        );
      }
    }

    return { swipeId: swipe.id, action: swipe.action, alreadySwiped: false, matched };
  }

  async findUserMatches(userId: string) {
    const matches = await this.prisma.match.findMany({
      where: {
        OR: [{ consumerId: userId }, { professionalId: userId }],
        status: { in: ['ACTIVE', 'CONVERTED'] },
      },
      include: {
        product: {
          include: { images: { take: 1, orderBy: { order: 'asc' } } },
        },
        consumer: { select: { id: true, name: true } },
        professional: { select: { id: true, name: true } },
      },
      orderBy: { matchedAt: 'desc' },
    });

    return matches.map((m) => ({
      id: m.id,
      product: {
        id: m.product.id,
        title: m.product.title,
        images: m.product.images.map((img) => ({ id: img.id, url: img.url })),
      },
      consumer: { id: m.consumer.id, name: m.consumer.name },
      professional: { id: m.professional.id, name: m.professional.name },
      status: m.status,
      conversationId: m.conversationId ?? undefined,
      matchedAt: m.matchedAt.toISOString(),
    }));
  }

  private async tryCreateMatchFromProfSwipe(
    productId: string,
    professionalId: string,
    professionalSwipeId: string,
  ): Promise<boolean> {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      select: { ownerId: true },
    });
    if (!product || product.ownerId === professionalId) return false;

    const consumerId = product.ownerId;

    let consumerSwipe = await this.prisma.swipe.findFirst({
      where: {
        actorId: consumerId,
        targetUserId: professionalId,
        forProductId: productId,
        action: 'LIKE',
      },
    });

    if (!consumerSwipe) {
      consumerSwipe = await this.prisma.swipe.create({
        data: {
          actorId: consumerId,
          targetUserId: professionalId,
          forProductId: productId,
          action: 'LIKE',
        },
      });
    }

    return this.createMatch(
      productId,
      consumerId,
      professionalId,
      professionalSwipeId,
      consumerSwipe.id,
    );
  }

  private async tryCreateMatchFromConsumerSwipe(
    productId: string,
    consumerId: string,
    professionalId: string,
    consumerSwipeId: string,
  ): Promise<boolean> {
    const professionalSwipe = await this.prisma.swipe.findFirst({
      where: {
        actorId: professionalId,
        targetProductId: productId,
        action: 'LIKE',
      },
    });
    if (!professionalSwipe) return false;

    return this.createMatch(
      productId,
      consumerId,
      professionalId,
      professionalSwipe.id,
      consumerSwipeId,
    );
  }

  private async createMatch(
    productId: string,
    consumerId: string,
    professionalId: string,
    professionalSwipeId: string,
    consumerSwipeId: string,
  ): Promise<boolean> {
    const existing = await this.prisma.match.findFirst({
      where: { productId, consumerId, professionalId },
    });

    if (existing) {
      // Match exists but has no conversation yet — create it
      if (!existing.conversationId) {
        await this.createConversationForMatch(existing.id, consumerId, professionalId);
      }
      return true;
    }

    // Create match and conversation atomically
    await this.prisma.$transaction(async (tx) => {
      const match = await tx.match.create({
        data: {
          productId,
          consumerId,
          professionalId,
          professionalSwipeId,
          consumerSwipeId,
          status: 'ACTIVE',
        },
      });

      const conversation = await tx.conversation.create({
        data: {
          type: 'DIRECT',
          participants: {
            create: [{ userId: consumerId }, { userId: professionalId }],
          },
        },
      });

      await tx.match.update({
        where: { id: match.id },
        data: { conversationId: conversation.id },
      });
    });

    return true;
  }

  // Creates a conversation for an existing match that has none yet (idempotent)
  async createConversationForMatch(
    matchId: string,
    consumerId: string,
    professionalId: string,
  ): Promise<string> {
    return this.prisma.$transaction(async (tx) => {
      const match = await tx.match.findUnique({
        where: { id: matchId },
        select: { conversationId: true },
      });

      if (match?.conversationId) return match.conversationId;

      const conversation = await tx.conversation.create({
        data: {
          type: 'DIRECT',
          participants: {
            create: [{ userId: consumerId }, { userId: professionalId }],
          },
        },
      });

      await tx.match.update({
        where: { id: matchId },
        data: { conversationId: conversation.id },
      });

      return conversation.id;
    });
  }
}
