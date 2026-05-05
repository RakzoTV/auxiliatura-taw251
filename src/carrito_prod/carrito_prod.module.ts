import { Module } from '@nestjs/common';
import { CarritoProdService } from './carrito_prod.service';
import { CarritoProdController } from './carrito_prod.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarritoProd } from './entities/carrito_prod.entity';
import { Producto } from 'src/producto/entities/producto.entity';
import { Carrito } from 'src/carrito/entities/carrito.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CarritoProd, Producto, Carrito])],
  controllers: [CarritoProdController],
  providers: [CarritoProdService],
})
export class CarritoProdModule {}
