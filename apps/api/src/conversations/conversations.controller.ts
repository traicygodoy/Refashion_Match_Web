import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SendMessageDto, SendMessageSchema } from '@refashion/shared';
import { ConversationsService } from './conversations.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  CurrentUser,
  JwtPayload,
} from '../common/decorators/current-user.decorator';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';

@ApiTags('conversations')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@Controller('conversations')
export class ConversationsController {
  constructor(private readonly conversationsService: ConversationsService) {}

  @Get()
  @ApiOperation({ summary: 'Lista conversas do usuário autenticado' })
  findAll(@CurrentUser() user: JwtPayload) {
    return this.conversationsService.findAll(user.sub);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retorna dados de uma conversa' })
  findOne(@Param('id') id: string, @CurrentUser() user: JwtPayload) {
    return this.conversationsService.findOne(id, user.sub);
  }

  @Get(':id/messages')
  @ApiOperation({ summary: 'Lista mensagens de uma conversa' })
  findMessages(
    @Param('id') id: string,
    @CurrentUser() user: JwtPayload,
    @Query('page') page = '1',
    @Query('limit') limit = '50',
  ) {
    return this.conversationsService.findMessages(
      id,
      user.sub,
      parseInt(page, 10),
      parseInt(limit, 10),
    );
  }

  @Post('from-match/:matchId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cria ou retorna conversa a partir de um match' })
  createFromMatch(
    @Param('matchId') matchId: string,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.conversationsService.createFromMatch(matchId, user.sub);
  }

  @Post(':id/messages')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Envia mensagem em uma conversa' })
  sendMessage(
    @Param('id') id: string,
    @CurrentUser() user: JwtPayload,
    @Body(new ZodValidationPipe(SendMessageSchema)) dto: SendMessageDto,
  ) {
    return this.conversationsService.sendMessage(id, user.sub, dto);
  }
}
