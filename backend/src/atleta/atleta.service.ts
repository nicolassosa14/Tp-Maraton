import { ConflictException, Injectable } from '@nestjs/common';
import { CreateAtletaDto } from './dto/create-atleta.dto';
import { UpdateAtletaDto } from './dto/update-atleta.dto';
import { Atleta } from './entities/atleta.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Ciudad } from 'src/ciudad/entities/ciudad.entity';

@Injectable()
export class AtletaService {
  constructor(
      @InjectRepository(Atleta)
      private readonly atletaRepository: Repository<Atleta>,
      @InjectRepository(Ciudad)
      private readonly ciudadRepository: Repository<Ciudad>,
    ) {}


  async crearAtleta(createAtletaDto: CreateAtletaDto) {
    
    try {
      const existe = await this.atletaRepository.findOneBy({dni: createAtletaDto.dni});
      if(existe) {
        throw new ConflictException('El DNI ya existe en la base de datos');
      }
      if(createAtletaDto.posicion < 1){
        throw new ConflictException('La posicion debe ser un numero mayor a 0');
      }

      const verificarciudad = await this.ciudadRepository.findOneBy({id: createAtletaDto.ciudadId});
      if(!verificarciudad){
        throw new ConflictException('La ciudad con id ' + createAtletaDto.ciudadId + ' no existe');
      }
      if(createAtletaDto.nombre.length < 3){
        throw new ConflictException('El nombre debe tener al menos 3 caracteres');
      }
      if(createAtletaDto.tiempo < 1){
        throw new ConflictException('El tiempo debe ser un numero mayor a 0');
      }

    const atleta = new Atleta(
      createAtletaDto.dni,
      createAtletaDto.nombre,
      createAtletaDto.tiempo,
      createAtletaDto.posicion,
      createAtletaDto.ciudadId,
    );

    this.atletaRepository.save(atleta);

    return 'Atleta agregado correctamente';

    } catch (error) {
      throw new Error('Error al agregar el atleta: ' + error.message);
    }
  }

  async BuscarAtletas() {
    const atletas = await this.atletaRepository.find();
    if(atletas.length === 0){
      return null;
    }
    return atletas;
  }

  async BuscarUnAtleta(id: number) {
    if(id < 1){
      throw new ConflictException('El id debe ser un numero mayor a 0');
    }
    const existe = await this.atletaRepository.findOneBy({id: id});
    if(!existe){
      throw new ConflictException('El atleta con id ' + id + ' no existe');
    }
    return existe;
  }

  async ActualizarAtleta(id: number, updateAtletaDto: UpdateAtletaDto) {
    try {
    if(!updateAtletaDto || Object.keys(updateAtletaDto).length === 0){
      throw new ConflictException('No se enviaron datos para actualizar');
    }
    if(id < 1){
      throw new ConflictException('El id debe ser un numero mayor a 0');
    }
    const existe = await this.atletaRepository.findOneBy({id: id});
    if(!existe){
      throw new ConflictException('El atleta con id ' + id + ' no existe');
    }

    await this.atletaRepository.update(id, updateAtletaDto);
    return 'Atleta actualizado correctamente';
    } catch (error) {
      throw new Error('Error al actualizar el atleta: ' + error.message);
    }
  }

  async EliminarAtleta(id: number) {
    try {
    const existe = await this.atletaRepository.findOneBy({id: id});
    if(id < 1){
      throw new ConflictException('El id debe ser un numero mayor a 0');
    }
    if(!existe){
      throw new ConflictException('El atleta con id ' + id + ' no existe');
    }

    await this.atletaRepository.delete(id);

    return 'atleta eliminado correctamente: id ' + id;

    } catch (error) {
      throw new Error( 'Error al eliminar el atleta: ' + error.message);
    }
  }
}
