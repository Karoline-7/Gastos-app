import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './categoria.entity';
import { CreateCategoriaDto } from './create-categoria.dto';
import { Gasto } from '../gastos/gasto.entity';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private readonly repo: Repository<Categoria>,

    @InjectRepository(Gasto)
    private readonly gastoRepo: Repository<Gasto>,
  ) {}

  // muestra las categorias ordenadas por nombre
  listar() {
    return this.repo.find({ order: { nombre: 'ASC' } });
  }

  // registra una nueva categoria
  async crear(dto: CreateCategoriaDto) {
    // quitamos los espacios al inicio y al final del nombre
    const nombre = dto.nombre.trim();

    // verifica que el nombre no este vacio
    if (!nombre) {
      throw new BadRequestException(
        'El nombre de la categoria no puede estar vacio',
      );
    }

    // busca si existe una categoria con el mismo nombre
    const existe = await this.repo
      .createQueryBuilder('categoria')
      .where('LOWER(TRIM(categoria.nombre)) = LOWER(:nombre)', { nombre })
      .getOne();

    // evita registrar categorias repetidas
    if (existe) {
      throw new ConflictException(
        'Ya existe una categoria con ese nombre',
      );
    }

    // guarda la categoria si no existe
    return this.repo.save(this.repo.create({ nombre }));
  }

  // elimina una categoria
  async eliminar(id: number) {
    // busca la categoria por su id
    const categoria = await this.repo.findOneBy({ id });

    // verifica que la categoria exista
    if (!categoria) {
      throw new NotFoundException('La categoria no existe');
    }

    // verifica si la categoria tiene gastos
    const gastosAsociados = await this.gastoRepo.count({
      where: {
        categoria: { id },
      },
    });

    // evita eliminar categorias que tengan gastos asociados
    if (gastosAsociados > 0) {
      throw new ConflictException(
        'No se puede eliminar la categoria porque tiene gastos asociados',
      );
    }

    // elimina la categoria si no tiene gastos
    await this.repo.remove(categoria);

    return { message: 'Categoria eliminada correctamente' };
  }
}
