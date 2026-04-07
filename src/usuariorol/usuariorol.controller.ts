import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsuariorolService } from './usuariorol.service';
import { CreateUsuariorolDto } from './dto/create-usuariorol.dto';
import { UpdateUsuariorolDto } from './dto/update-usuariorol.dto';

@Controller('usuariorol')
export class UsuariorolController {
  constructor(private readonly usuariorolService: UsuariorolService) {}

  @Post()
  create(@Body() createUsuariorolDto: CreateUsuariorolDto) {
    return this.usuariorolService.create(createUsuariorolDto);
  }

  @Get()
  findAll() {
    return this.usuariorolService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usuariorolService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUsuariorolDto: UpdateUsuariorolDto) {
    return this.usuariorolService.update(+id, updateUsuariorolDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usuariorolService.remove(+id);
  }
}
