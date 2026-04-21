import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString, MaxLength, MinLength } from "class-validator";
import { IsNull } from "typeorm";

export class CreateProductoDto {
    
    @ApiProperty({description: "Nombre del producto"})
    @IsString()
    @MinLength(1)
    @MaxLength(15)
    nombre: string;

    @ApiProperty()
    @IsNumber()
    precio: number;
}
