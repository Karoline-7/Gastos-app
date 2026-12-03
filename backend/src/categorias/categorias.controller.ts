import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CategoriasService } from './categorias.service';
import { CreateCategoriaDto } from './create-categoria.dto';

//Controlador para manejar las rutas relacionadas con las categorias
@Controller('categorias')
export class CategoriasController {
  constructor(private readonly service: CategoriasService) {}

//Consulta los datos de todas las categorias cuando alguien los pide
  @Get()
  listar() {
    return this.service.listar();
  }

  //Elimina una categoria por id
  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.service.eliminar(id);
  }
  
//Cuando se envian datos para crear una nueva categoria, se llama a este metodo 
  @Post()
  crear(@Body() dto: CreateCategoriaDto) {
    return this.service.crear(dto);
  }
}
