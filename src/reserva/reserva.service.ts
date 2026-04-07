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
    private readonly reservaRepository: Repository<Reserva>,

    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>
  ){}

  async create(createReservaDto: CreateReservaDto) {
    const usuario = await this.usuarioRepository.findOneBy({
      idUsuario: createReservaDto.idUsuario
    })
    if(!usuario){
      throw new NotFoundException("Usuario no encontrado");
    }
    const reserva = this.reservaRepository.create({
      ...createReservaDto,
      usuario: usuario
    });

    return await this.reservaRepository.save(reserva);
  }

  async findAll() {
    return await this.reservaRepository.find(
      {
        relations: ["usuario"]
      }
    );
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
