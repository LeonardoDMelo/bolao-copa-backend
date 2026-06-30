import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateCampanhaOpcaoDto } from './create-campanha-opcao.dto';

export class UpdateCampanhaOpcaoDto extends PartialType(
  OmitType(CreateCampanhaOpcaoDto, ['campanha_id'] as const),
) {}
