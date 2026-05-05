import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductoModule } from './producto/producto.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CanchaModule } from './cancha/cancha.module';
import { PersonaModule } from './persona/persona.module';
import { UsuarioModule } from './usuario/usuario.module';
import { ReservaModule } from './reserva/reserva.module';
import { DisciplinaModule } from './disciplina/disciplina.module';
import { TieneModule } from './tiene/tiene.module';
import { CategoriaModule } from './categoria/categoria.module';
import { AuthModule } from './auth/auth.module';
import { CarritoModule } from './carrito/carrito.module';
import { CarritoProdModule } from './carrito_prod/carrito_prod.module';

@Module({
  imports: [TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: '123456',
    database: 'auxiliatura',
    autoLoadEntities: true,
    synchronize: true,
    //dropSchema: true
  }),
    ProductoModule,
    CanchaModule,
    PersonaModule,
    UsuarioModule,
    ReservaModule,
    DisciplinaModule,
    TieneModule,
    CategoriaModule,
    AuthModule,
    CarritoModule,
    CarritoProdModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
