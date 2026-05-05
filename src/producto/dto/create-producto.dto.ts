import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNumber, IsString, MaxLength, MinLength } from "class-validator";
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

    @ApiProperty()
    @IsNumber()
    stock: number;

    @ApiProperty()
    @IsBoolean()
    activo: boolean;
}
