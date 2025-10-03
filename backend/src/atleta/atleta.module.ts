import { Module } from '@nestjs/common';
import { AtletaService } from './atleta.service';
import { AtletaController } from './atleta.controller';
import { Atleta } from './entities/atleta.entity'
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ciudad } from 'src/ciudad/entities/ciudad.entity';

@Module({
  controllers: [AtletaController],
  providers: [AtletaService],
    imports:[
      TypeOrmModule.forFeature([Atleta, Ciudad]),
    ],
})
export class AtletaModule {}
