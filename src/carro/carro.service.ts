import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCarroDto } from './dto/create-carro.dto';
import { UpdateCarroDto } from './dto/update-carro.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Carro } from './entities/carro.entity';

@Injectable()
export class CarroService {

  constructor(
    @InjectRepository(Carro)
    private readonly carroRepository: Repository<Carro>
  ){}

  async create(createCarroDto: CreateCarroDto) : Promise<Carro> {
    const carro = this.carroRepository.create(createCarroDto);
    return await this.carroRepository.save(carro);
  }

  async findAll() : Promise<Carro[]>{
    return await this.carroRepository.find();
  }

  async findOne(id: number) {
    const carro = await this.carroRepository.findOneBy({idCarro: id });
    if(!carro){
      throw new NotFoundException("Carro no encontrado");
    }
    return carro;
  }

  async buscarPorMarca(marca: string){
    const carro = 
    await this.carroRepository.find({where: {marca: marca}});
    // select * from carro where marca = 'marca'
    if(!carro){
      throw new NotFoundException("Marca no encontrada");
    }
    return carro;
  }

  async update(id: number, updateCarroDto: UpdateCarroDto) {
    const carro = await this.carroRepository.findOneBy({idCarro: id });
    if(!carro){
      throw new NotFoundException("Carro no encontrado");
    }

    return await this.carroRepository.update(id, updateCarroDto);

  }

  async remove(id: number) {
    const carro = await this.carroRepository.findOneBy({idCarro: id });
    if(!carro){
      throw new NotFoundException("Carro no encontrado");
    }
    return await this.carroRepository.softDelete(id);
  }
}
