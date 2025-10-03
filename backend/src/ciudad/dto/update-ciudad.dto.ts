import { IsString, IsNotEmpty, MinLength } from 'class-validator';
export class UpdateCiudadDto {
        @IsNotEmpty()
        @IsString()
        @MinLength(3)
        readonly nombre: string;
}
