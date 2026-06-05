import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SwipeDto, SwipeSchema } from '@refashion/shared';
import { MatchesService } from './matches.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  CurrentUser,
  JwtPayload,
} from '../common/decorators/current-user.decorator';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';

@ApiTags('matches')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@Controller('matches')
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Get('feed')
  @ApiOperation({ summary: 'Retorna feed de produtos para swipe' })
  feed(@CurrentUser() user: JwtPayload) {
    return this.matchesService.feed(user.sub);
  }

  @Get()
  @ApiOperation({ summary: 'Lista matches do usuário autenticado' })
  findAll(@CurrentUser() user: JwtPayload) {
    return this.matchesService.findUserMatches(user.sub);
  }

  @Post('swipe')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Registra um swipe (LIKE ou PASS)' })
  swipe(
    @CurrentUser() user: JwtPayload,
    @Body(new ZodValidationPipe(SwipeSchema)) dto: SwipeDto,
  ) {
    return this.matchesService.swipe(user.sub, dto);
  }
}
