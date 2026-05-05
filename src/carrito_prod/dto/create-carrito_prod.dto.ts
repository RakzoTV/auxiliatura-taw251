import { ApiProperty } from "@nestjs/swagger";
import { IsNumber } from "class-validator";

export class CreateCarritoProdDto {
    @ApiProperty()
    @IsNumber()
    idCarrito: number;

    @ApiProperty()
    @IsNumber()
    idProd: number;

    @ApiProperty()
    @IsNumber()
    cantidad: number;
}
