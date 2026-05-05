import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateCarritoDto {
    @ApiProperty()
    @IsNumber() 
    idUsuario: number; 

    @ApiProperty()
    @IsString()
    estado: string;

}
