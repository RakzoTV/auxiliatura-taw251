import { Module } from '@nestjs/common';
import { TieneService } from './tiene.service';
import { TieneController } from './tiene.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tiene } from './entities/tiene.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tiene])],
  controllers: [TieneController],
  providers: [TieneService],
})
export class TieneModule {}
