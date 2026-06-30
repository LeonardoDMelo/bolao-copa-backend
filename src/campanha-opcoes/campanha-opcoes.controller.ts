import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { TipoUsuario } from '@prisma/client';
import { Roles } from '../common/decorators/roles.decorator';
import { CampanhaOpcoesService } from './campanha-opcoes.service';
import { CreateCampanhaOpcaoDto } from './dto/create-campanha-opcao.dto';
import { UpdateCampanhaOpcaoDto } from './dto/update-campanha-opcao.dto';

@ApiTags('Opcoes de Campanha')
@ApiBearerAuth()
@Controller('campanha-opcoes')
export class CampanhaOpcoesController {
  constructor(private service: CampanhaOpcoesService) {}

  @Post()
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Criar opcao de campanha (ADMIN)' })
  create(@Body() dto: CreateCampanhaOpcaoDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar opcoes de campanha' })
  @ApiQuery({ name: 'campanha_id', required: false })
  findAll(@Query('campanha_id') campanhaId?: string) {
    return this.service.findAll(
      campanhaId ? parseInt(campanhaId, 10) : undefined,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar opcao por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Atualizar opcao (ADMIN)' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCampanhaOpcaoDto,
  ) {
    return this.service.update(id, dto);
  }

  @Patch(':id/resultado-final')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Definir opcao como resultado final (ADMIN)' })
  definirResultadoFinal(@Param('id', ParseIntPipe) id: number) {
    return this.service.definirResultadoFinal(id);
  }

  @Delete(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Inativar opcao (ADMIN)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
