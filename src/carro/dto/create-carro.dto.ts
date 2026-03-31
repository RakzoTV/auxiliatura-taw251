import { IsInt, IsString } from "class-validator";

export class CreateCarroDto {

    @IsString()
    nombre: string;
    @IsString()
    marca: string;
    @IsString()
    modelo: string;
    @IsInt()
    precio: number;
}
