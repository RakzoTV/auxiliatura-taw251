import { Module } from '@nestjs/common';
import { UsuariorolService } from './usuariorol.service';
import { UsuariorolController } from './usuariorol.controller';

@Module({
  controllers: [UsuariorolController],
  providers: [UsuariorolService],
})
export class UsuariorolModule {}
