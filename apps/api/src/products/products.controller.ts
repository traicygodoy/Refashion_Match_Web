import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ProductFiltersDto, ProductFiltersSchema } from '@refashion/shared';
import { ProductsService } from './products.service';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Lista produtos ativos do marketplace' })
  findAll(
    @Query(new ZodValidationPipe(ProductFiltersSchema))
    filters: ProductFiltersDto,
  ) {
    return this.productsService.findAll(filters);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retorna detalhes de um produto' })
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }
}
