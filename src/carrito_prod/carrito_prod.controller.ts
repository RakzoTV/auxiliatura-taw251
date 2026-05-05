import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CarritoProdService } from './carrito_prod.service';
import { CreateCarritoProdDto } from './dto/create-carrito_prod.dto';
import { UpdateCarritoProdDto } from './dto/update-carrito_prod.dto';

@Controller('carrito-prod')
export class CarritoProdController {
  constructor(private readonly carritoProdService: CarritoProdService) {}

  @Post()
  create(@Body() createCarritoProdDto: CreateCarritoProdDto) {
    return this.carritoProdService.create(createCarritoProdDto);
  }

  @Get()
  findAll() {
    return this.carritoProdService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.carritoProdService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCarritoProdDto: UpdateCarritoProdDto) {
    return this.carritoProdService.update(+id, updateCarritoProdDto);
  }

  @Delete('/carrito/:idCarrito/producto/:idProd')
  remove(@Param('idCarrito') idCarrito: number, @Param('idProd') idProd: number) {
    return this.carritoProdService.remove(+idCarrito, +idProd);
  }
}
