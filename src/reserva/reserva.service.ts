import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaDto } from './dto/update-reserva.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Reserva } from './entities/reserva.entity';
import { Repository } from 'typeorm';
import { Usuario } from 'src/usuario/entities/usuario.entity';

@Injectable()
export class ReservaService {
  constructor(
    @InjectRepository(Reserva)
    private readonly reservaRepo: Repository<Reserva>,
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>
  ){}
  async create(createReservaDto: CreateReservaDto) {
    const usuario = await this.usuarioRepo.findOne({where: {idUsuario: createReservaDto.idUsuario}});
    if(!usuario) throw new NotFoundException("Usuario no encontrado");
    
    const reserva = await this.reservaRepo.create(
      {
        ...createReservaDto,
        idUsuario: createReservaDto.idUsuario
      }
    )
    return await this.reservaRepo.save(reserva);
  }

  async findAll() {
    return await this.reservaRepo.find({relations: ["usuario"]});
  }

  findOne(id: number) {
    return `This action returns a #${id} reserva`;
  }

  update(id: number, updateReservaDto: UpdateReservaDto) {
    return `This action updates a #${id} reserva`;
  }

  remove(id: number) {
    return `This action removes a #${id} reserva`;
  }
}
