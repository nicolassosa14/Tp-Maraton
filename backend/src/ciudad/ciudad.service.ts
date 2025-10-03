import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository} from 'typeorm'
import {Ciudad} from './entities/ciudad.entity'
import { CreateCiudadDto } from './dto/create-ciudad.dto';
import { UpdateCiudadDto } from './dto/update-ciudad.dto';

@Injectable()
export class CiudadService {
  constructor(
    @InjectRepository(Ciudad)
    private readonly ciudadRepository: Repository<Ciudad>,
  ) {}
  async createCiudad(createCiudadDto: CreateCiudadDto) {
    try {
        const ciudad = new Ciudad(createCiudadDto.nombre);
        await this.ciudadRepository.save(ciudad);
        return 'Ciudad agregada correctamente';
      } catch (error) {
        throw new Error('No se pudo crear la ciudad');
      }
  }

  async BuscarTodasLasCiudades() {
    return await this.ciudadRepository.find();
  }
  
  async BuscarCiudad(id:number) {
    return await this.ciudadRepository.findOneBy({id});
  }

  async updateCiudad(id: number, updateCiudadDto: UpdateCiudadDto) {
  try {

    const existe = await this.ciudadRepository.findOneBy({ id });
    if (!existe) {
      throw new ConflictException(`No existe una ciudad con id ${id}`);
    }

    const ciudad = new Ciudad(updateCiudadDto.nombre);
    await this.ciudadRepository.update(id, ciudad);

    return 'Ciudad actualizada correctamente, id: ' + id + ' ' + ciudad.getNombre();
  } catch (error) {
    throw new ConflictException('No se pudo actualizar la ciudad');
  }
  }

  async EliminarCiudad(id: number) {
    try {
      const existe = await this.ciudadRepository.findOneBy({ id });
      if (!existe) {
        throw new ConflictException(`No existe una ciudad con id ${id}`);
      }
      await this.ciudadRepository.delete(id);
      return 'Ciudad eliminada correctamente, id: ' + id;
    } catch (error) {
      throw new ConflictException('No se pudo eliminar la ciudad');
    }
  }
}
