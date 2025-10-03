import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { CiudadService } from './ciudad.service';
import { CreateCiudadDto } from './dto/create-ciudad.dto';
import { UpdateCiudadDto } from './dto/update-ciudad.dto';

@Controller('ciudades')
export class CiudadController {
  constructor(private readonly ciudadService: CiudadService) {}

  @Post()
  crearCiudadRequest(@Body() createCiudadDto: CreateCiudadDto) {
    return this.ciudadService.createCiudad(createCiudadDto);
  }

  @Get()
  BuscarTodasLasCiudadesRequest() {
    return this.ciudadService.BuscarTodasLasCiudades();
  }

  @Get(':id')
  BuscarCiudad(@Param('id') id: number) {
    return this.ciudadService.BuscarCiudad(id);
  }

  @Put(':id')
  ActualizarCiudadRequest(@Param('id') id: number, @Body() updateCiudadDto: UpdateCiudadDto) {
    
    return this.ciudadService.updateCiudad(id, updateCiudadDto);
  }

  @Delete(':id')
  EliminarCiudadRequest(@Param('id') id: number) {
    return this.ciudadService.EliminarCiudad(id);
  }
}
