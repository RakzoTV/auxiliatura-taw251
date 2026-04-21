import { Injectable } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { NotFoundError } from 'rxjs';
/*
export interface Producto {
  id: number,
  nombre: string,
  precio: number
} 
private productos: Producto[] = [
    {id: 1, nombre: 'Producto 1', precio: 10},
    {id: 2, nombre: 'Producto 2', precio: 20},
    {id: 3, nombre: 'Producto 3', precio: 30},
  ]*/

@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>
  ){}


  async create(createProductoDto: CreateProductoDto) {
    const producto = this.productoRepository.create(createProductoDto);
    return await this.productoRepository.save(producto)
  }

  async obtenerProductos() : Promise<Producto[]> {
    return await this.productoRepository.find({relations: ['categoria']});
  }

  findOne(id: number) {
    //return this.productos.find(p => p.id === id);
  }


  async update(id: number, updateProductoDto: UpdateProductoDto) {
    const producto = await this.productoRepository.findOneBy({idProd:id});
    if (!producto){
      throw new NotFoundError("Producto no encontrado");
    }
    return await this.productoRepository.update(id, updateProductoDto);
  }

  async remove(id: number) {
    const producto = await this.productoRepository.findOneBy({idProd:id});
    if (!producto){
      throw new NotFoundError("Producto no encontrado");
    }

    //return await this.productoRepository.delete(id);
    return await this.productoRepository.softDelete(id);
  }
}

