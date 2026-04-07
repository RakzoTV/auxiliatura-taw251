import { Injectable } from '@nestjs/common';
import { CreateUsuariorolDto } from './dto/create-usuariorol.dto';
import { UpdateUsuariorolDto } from './dto/update-usuariorol.dto';

@Injectable()
export class UsuariorolService {
  create(createUsuariorolDto: CreateUsuariorolDto) {
    return 'This action adds a new usuariorol';
  }

  findAll() {
    return `This action returns all usuariorol`;
  }

  findOne(id: number) {
    return `This action returns a #${id} usuariorol`;
  }

  update(id: number, updateUsuariorolDto: UpdateUsuariorolDto) {
    return `This action updates a #${id} usuariorol`;
  }

  remove(id: number) {
    return `This action removes a #${id} usuariorol`;
  }
}
