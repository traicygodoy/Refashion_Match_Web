import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { buildPaginationMeta, SendMessageDto } from '@refashion/shared';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ConversationsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: string) {
    const convs = await this.prisma.conversation.findMany({
      where: { participants: { some: { userId } } },
      include: {
        participants: {
          include: { user: { select: { id: true, name: true } } },
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
          include: { sender: { select: { id: true, name: true } } },
        },
      },
      orderBy: { lastMessageAt: 'desc' },
    });

    return convs.map((conv) => {
      const others = conv.participants
        .filter((p) => p.userId !== userId)
        .map((p) => ({ userId: p.user.id, name: p.user.name }));

      const last = conv.messages[0];

      return {
        id: conv.id,
        type: conv.type,
        participants: others,
        lastMessage: last
          ? {
              id: last.id,
              content: last.content ?? undefined,
              sender: { id: last.sender.id, name: last.sender.name },
              createdAt: last.createdAt.toISOString(),
            }
          : undefined,
        lastMessageAt: conv.lastMessageAt?.toISOString(),
        unreadCount: 0,
        createdAt: conv.createdAt.toISOString(),
      };
    });
  }

  async findMessages(
    conversationId: string,
    userId: string,
    page: number,
    limit: number,
  ) {
    const participant = await this.prisma.conversationParticipant.findUnique({
      where: { conversationId_userId: { conversationId, userId } },
    });
    if (!participant) throw new ForbiddenException('Acesso negado à conversa');

    const [total, messages] = await Promise.all([
      this.prisma.message.count({ where: { conversationId } }),
      this.prisma.message.findMany({
        where: { conversationId },
        include: { sender: { select: { id: true, name: true } } },
        orderBy: { createdAt: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return {
      data: messages.map((m) => ({
        id: m.id,
        conversationId: m.conversationId,
        sender: { id: m.sender.id, name: m.sender.name },
        content: m.content ?? undefined,
        type: m.type,
        attachments: [],
        createdAt: m.createdAt.toISOString(),
      })),
      meta: buildPaginationMeta(total, page, limit),
    };
  }

  async sendMessage(
    conversationId: string,
    userId: string,
    dto: SendMessageDto,
  ) {
    const participant = await this.prisma.conversationParticipant.findUnique({
      where: { conversationId_userId: { conversationId, userId } },
    });
    if (!participant) throw new ForbiddenException('Acesso negado à conversa');

    const message = await this.prisma.$transaction(async (tx) => {
      const msg = await tx.message.create({
        data: {
          conversationId,
          senderId: userId,
          content: dto.content,
          type: dto.type ?? 'TEXT',
        },
        include: { sender: { select: { id: true, name: true } } },
      });
      await tx.conversation.update({
        where: { id: conversationId },
        data: { lastMessageAt: new Date() },
      });
      return msg;
    });

    return {
      id: message.id,
      conversationId: message.conversationId,
      sender: { id: message.sender.id, name: message.sender.name },
      content: message.content ?? undefined,
      type: message.type,
      attachments: [],
      createdAt: message.createdAt.toISOString(),
    };
  }

  async createFromMatch(matchId: string, userId: string): Promise<{ conversationId: string }> {
    const match = await this.prisma.match.findUnique({
      where: { id: matchId },
      select: { id: true, consumerId: true, professionalId: true, conversationId: true },
    });

    if (!match) throw new NotFoundException('Match não encontrado');

    if (match.consumerId !== userId && match.professionalId !== userId) {
      throw new ForbiddenException('Acesso negado ao match');
    }

    if (match.conversationId) {
      return { conversationId: match.conversationId };
    }

    const conversationId = await this.prisma.$transaction(async (tx) => {
      const re = await tx.match.findUnique({
        where: { id: matchId },
        select: { conversationId: true },
      });
      if (re?.conversationId) return re.conversationId;

      const conversation = await tx.conversation.create({
        data: {
          type: 'DIRECT',
          participants: {
            create: [{ userId: match.consumerId }, { userId: match.professionalId }],
          },
        },
      });

      await tx.match.update({
        where: { id: matchId },
        data: { conversationId: conversation.id },
      });

      return conversation.id;
    });

    return { conversationId };
  }

  async findOne(conversationId: string, userId: string) {
    const conv = await this.prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        participants: {
          include: { user: { select: { id: true, name: true } } },
        },
      },
    });

    if (!conv) throw new NotFoundException('Conversa não encontrada');

    const isParticipant = conv.participants.some((p) => p.userId === userId);
    if (!isParticipant) throw new ForbiddenException('Acesso negado à conversa');

    return {
      id: conv.id,
      type: conv.type,
      participants: conv.participants.map((p) => ({
        userId: p.user.id,
        name: p.user.name,
      })),
    };
  }
}
