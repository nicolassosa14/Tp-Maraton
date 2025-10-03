import { IsNotEmpty, IsNumber, IsString, Min, MinLength } from "class-validator";

export class CreateAtletaDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    nombre: string
    @IsNotEmpty()
    @IsNumber()
    dni: number;
    @IsNotEmpty()
    @IsNumber()
    @Min(1)
    tiempo: number;
    @IsNotEmpty()
    @IsNumber()
    @Min(1)
    posicion: number;
    @IsNotEmpty()
    @IsNumber()
    @Min(1)
    ciudadId: number;
}
