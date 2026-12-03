import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriasService } from './categorias.service';
import { CategoriasController } from './categorias.controller';
import { Categoria } from './categoria.entity';
import { Gasto } from '../gastos/gasto.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Categoria , Gasto])],
  providers: [CategoriasService],
  controllers: [CategoriasController],
})
export class CategoriasModule {}