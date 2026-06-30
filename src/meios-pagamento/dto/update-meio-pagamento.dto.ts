import { PartialType } from '@nestjs/swagger';
import { CreateMeioPagamentoDto } from './create-meio-pagamento.dto';

export class UpdateMeioPagamentoDto extends PartialType(CreateMeioPagamentoDto) {}
