import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateCiudadDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    readonly nombre: string;
}
