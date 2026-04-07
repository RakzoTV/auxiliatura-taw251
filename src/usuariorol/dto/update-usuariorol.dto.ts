import { PartialType } from '@nestjs/mapped-types';
import { CreateUsuariorolDto } from './create-usuariorol.dto';

export class UpdateUsuariorolDto extends PartialType(CreateUsuariorolDto) {}
