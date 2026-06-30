import { Module } from '@nestjs/common';
import { CampanhaOpcoesController } from './campanha-opcoes.controller';
import { CampanhaOpcoesService } from './campanha-opcoes.service';

@Module({
  controllers: [CampanhaOpcoesController],
  providers: [CampanhaOpcoesService],
})
export class CampanhaOpcoesModule {}
