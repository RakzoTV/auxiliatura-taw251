import { IsNumber, IsString, MaxLength, MinLength } from "class-validator";
import { IsNull } from "typeorm";

export class CreateProductoDto {
    
    @IsString()
    @MinLength(1)
    @MaxLength(10)
    nombre: string;

    @IsNumber()
    precio: number;
}
