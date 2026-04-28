import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { Repository } from 'typeorm';
import { Persona } from 'src/persona/entities/persona.entity';
import { NotFoundError } from 'rxjs';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,
    //@InjectRepository(Persona)
    //private readonly personaRepo: Repository<Persona>
  ){}
  async create(createUsuarioDto: CreateUsuarioDto) {
    /*
    const persona = await this.personaRepo.findOne({where: {idPersona: createUsuarioDto.idPersona}});
    if(!persona) throw new NotFoundException("Persona no encontrada");

    const usuario = await this.usuarioRepo.create(
      {
        ...createUsuarioDto,
        idUsuario: createUsuarioDto.idPersona
      }
    )*/

      const usuario = await this.usuarioRepo.create(createUsuarioDto);
    return await this.usuarioRepo.save(usuario);
  }

  async findAll() {

    //return await this.usuarioRepo.find({relations: ["persona"]});
    return await this.usuarioRepo.find({});

  }

  async fimdOneByEmail(email: string) {
    return await this.usuarioRepo.findOneBy({email: email})
  }

  findOne(id: number) {
    return `This action returns a #${id} usuario`;
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return `This action updates a #${id} usuario`;
  }

  remove(id: number) {
    return `This action removes a #${id} usuario`;
  }
}
