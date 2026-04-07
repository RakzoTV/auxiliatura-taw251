import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductoModule } from './producto/producto.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarroModule } from './carro/carro.module';
import { UsuarioModule } from './usuario/usuario.module';
import { PersonaModule } from './persona/persona.module';
import { ReservaModule } from './reserva/reserva.module';
import { RolModule } from './rol/rol.module';
import { UsuariorolModule } from './usuariorol/usuariorol.module';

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
    }),
    ProductoModule,
    CarroModule,
    UsuarioModule,
    PersonaModule,
    ReservaModule,
    RolModule,
    UsuariorolModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
