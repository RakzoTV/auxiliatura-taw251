import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from './entities/categoria.entity';
import { Repository } from 'typeorm';
import { Producto } from 'src/producto/entities/producto.entity';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categoriaRepo: Repository<Categoria>,
    @InjectRepository(Producto)
    private readonly productoRepo: Repository<Producto>
  ){}

  async create(createCategoriaDto: CreateCategoriaDto) {
    const producto = this.productoRepo.findOneBy({idProd: createCategoriaDto.idProd})
    if(!producto){
      throw new NotFoundException("Producto no encontrado");
    }
    const categoria = this.categoriaRepo.create(
      {
        ...createCategoriaDto,
        idProd: createCategoriaDto.idProd
      }
    );

    return await this.categoriaRepo.save(categoria);
  }

  async findAll() {
    return await this.categoriaRepo.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} categoria`;
  }

  update(id: number, updateCategoriaDto: UpdateCategoriaDto) {
    return `This action updates a #${id} categoria`;
  }

  remove(id: number) {
    return `This action removes a #${id} categoria`;
  }
}
