import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { TipoUsuario } from '@prisma/client';
import { Roles } from '../common/decorators/roles.decorator';
import { CreateMeioPagamentoDto } from './dto/create-meio-pagamento.dto';
import { UpdateMeioPagamentoDto } from './dto/update-meio-pagamento.dto';
import { MeiosPagamentoService } from './meios-pagamento.service';

@ApiTags('Meios de Pagamento')
@ApiBearerAuth()
@Controller('meios-pagamento')
export class MeiosPagamentoController {
  constructor(private service: MeiosPagamentoService) {}

  @Post()
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Criar meio de pagamento' })
  create(@Body() dto: CreateMeioPagamentoDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar meios de pagamento' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar meio de pagamento por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Atualizar meio de pagamento' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMeioPagamentoDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Inativar meio de pagamento' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
