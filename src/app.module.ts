import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductoModule } from './producto/producto.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarroModule } from './carro/carro.module';

@Module({
  imports: [TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'auxiliatura',
      autoLoadEntities: true,
      synchronize: true,
    }),
    ProductoModule,
    CarroModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
