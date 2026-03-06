import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { PermisosController } from './permisos.controller';
import { PermisosService } from './permisos.service';

@Module({
  imports: [HttpModule],
  controllers: [PermisosController],
  providers: [PermisosService],
})
export class PermisosModule {}