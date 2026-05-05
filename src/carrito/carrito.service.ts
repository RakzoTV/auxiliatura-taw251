import { Injectable } from '@nestjs/common';
import { CreateCarritoDto } from './dto/create-carrito.dto';
import { UpdateCarritoDto } from './dto/update-carrito.dto';
import { Repository } from 'typeorm';
import { Carrito } from './entities/carrito.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class CarritoService {

  constructor(
    @InjectRepository(Carrito)
    private readonly carritoRepo: Repository<Carrito>
  ){}

  async create(createCarritoDto: CreateCarritoDto) {
    const existeCarrito = await this.carritoRepo.findOneBy({
      idUsuario: createCarritoDto.idUsuario,
      estado: "ACTIVO"
    });

    if(existeCarrito){
      return existeCarrito;
    }

    const nuevoCarrito = this.carritoRepo.create(
      {...createCarritoDto,
        idUsuario: createCarritoDto.idUsuario,
      }
    );
    return await this.carritoRepo.save(nuevoCarrito);
  }
º
  async findAll() {
    return await this.carritoRepo.find({relations: ["carritoProds.producto"]});
  }

  findOne(id: number) {
    return `This action returns a #${id} carrito`;
  }

  update(id: number, updateCarritoDto: UpdateCarritoDto) {
    return `This action updates a #${id} carrito`;
  }

  remove(id: number) {
    return `This action removes a #${id} carrito`;
  }
}
