import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { TipoUsuario } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { ApostasService } from './apostas.service';
import { CreateApostaDto } from './dto/create-aposta.dto';

@ApiTags('Apostas')
@ApiBearerAuth()
@Controller('apostas')
export class ApostasController {
  constructor(private service: ApostasService) {}

  @Post()
  @ApiOperation({ summary: 'Criar aposta/bolao' })
  create(
    @CurrentUser() user: { id: number },
    @Body() dto: CreateApostaDto,
  ) {
    return this.service.create(user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar apostas' })
  findAll(@CurrentUser() user: { id: number; tipo_usuario: TipoUsuario }) {
    if (user.tipo_usuario === TipoUsuario.ADMIN) {
      return this.service.findAll();
    }
    return this.service.findAll(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar aposta por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
}
