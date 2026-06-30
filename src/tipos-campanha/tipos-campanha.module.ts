import { Module } from '@nestjs/common';
import { TiposCampanhaController } from './tipos-campanha.controller';
import { TiposCampanhaService } from './tipos-campanha.service';

@Module({
  controllers: [TiposCampanhaController],
  providers: [TiposCampanhaService],
})
export class TiposCampanhaModule {}
