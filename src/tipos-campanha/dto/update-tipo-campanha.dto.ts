import { PartialType } from '@nestjs/swagger';
import { CreateTipoCampanhaDto } from './create-tipo-campanha.dto';

export class UpdateTipoCampanhaDto extends PartialType(CreateTipoCampanhaDto) {}
