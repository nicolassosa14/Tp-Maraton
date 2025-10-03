import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { AtletaService } from './atleta.service';
import { CreateAtletaDto } from './dto/create-atleta.dto';
import { UpdateAtletaDto } from './dto/update-atleta.dto';

@Controller('atletas')
export class AtletaController {
  constructor(private readonly atletaService: AtletaService) {}

  @Post()
  CrearAtletaRequest(@Body() createAtletaDto: CreateAtletaDto) {
    return this.atletaService.crearAtleta(createAtletaDto);
  }

  @Get()
  ObtenerAtletasRequest() {
    return this.atletaService.BuscarAtletas();
  }

  @Get(':id')
  BuscarAtletaRequest(@Param('id') id: number) {
    return this.atletaService.BuscarUnAtleta(id);
  }

  @Put(':id')
  ActualizarAtletaRequest(@Param('id') id: number, @Body() updateAtletaDto: UpdateAtletaDto) {
    return this.atletaService.ActualizarAtleta(id, updateAtletaDto);
  }

  @Delete(':id')
  EliminarAtletaRequest(@Param('id') id: number) {
    return this.atletaService.EliminarAtleta(id);
  }
}
