import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCarritoProdDto } from './dto/create-carrito_prod.dto';
import { UpdateCarritoProdDto } from './dto/update-carrito_prod.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CarritoProd } from './entities/carrito_prod.entity';
import { Repository } from 'typeorm';
import { Producto } from 'src/producto/entities/producto.entity';
import { Carrito } from 'src/carrito/entities/carrito.entity';

@Injectable()
export class CarritoProdService {
  constructor(
    @InjectRepository(CarritoProd)
    private readonly carritoProdRepository: Repository<CarritoProd>,

    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,

    @InjectRepository(Carrito)
    private readonly carritoRepository: Repository<Carrito>
  ){}
  async create(createCarritoProdDto: CreateCarritoProdDto) {
    const carrito = await this.carritoRepository.findOneBy({
      idCarrito: createCarritoProdDto.idCarrito,
      estado: "ACTIVO"
    });

    if(!carrito) throw new NotFoundException("Carrito no encontrado o no activo");

    const producto = await this.productoRepository.findOneBy({
      idProd: createCarritoProdDto.idProd,
      activo: true
    })

    if(!producto) throw new NotFoundException("Producto no encontrado o no activo");

    if(producto.stock === 0) throw new BadRequestException("Producto sin stock");

    const existeProd = await this.carritoProdRepository.findOneBy({
      idCarrito: createCarritoProdDto.idCarrito,
      idProd: createCarritoProdDto.idProd
    });

    if(existeProd) throw new BadRequestException("Producto ya existe en el carrito");

    const item = this.carritoProdRepository.create({
      idCarrito: createCarritoProdDto.idCarrito,
      idProd: createCarritoProdDto.idProd,
      cantidad: createCarritoProdDto.cantidad,
      precioUnitario: producto.precio
    });

    return await this.carritoProdRepository.save(item);
  }

  async findAll() {
    return await this.carritoProdRepository.find({relations: ["producto"]});
  }

  findOne(id: number) {
    return `This action returns a #${id} carritoProd`;
  }

  update(id: number, updateCarritoProdDto: UpdateCarritoProdDto) {
    return `This action updates a #${id} carritoProd`;
  }

  async remove(idCarrito: number, idProd: number) {
    const item = await this.carritoProdRepository.findOneBy({
      idCarrito: idCarrito,
      idProd: idProd
    });

    if(!item) throw new NotFoundException("Item no encontrado");

    return await this.carritoProdRepository.remove(item);
  }

}
