import { PartialType } from '@nestjs/swagger';
import { CreateCarritoProdDto } from './create-carrito_prod.dto';

export class UpdateCarritoProdDto extends PartialType(CreateCarritoProdDto) {}
