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
import { CreateTipoCampanhaDto } from './dto/create-tipo-campanha.dto';
import { UpdateTipoCampanhaDto } from './dto/update-tipo-campanha.dto';
import { TiposCampanhaService } from './tipos-campanha.service';

@ApiTags('Tipos de Campanha')
@ApiBearerAuth()
@Controller('tipos-campanha')
export class TiposCampanhaController {
  constructor(private service: TiposCampanhaService) {}

  @Post()
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Criar tipo de campanha' })
  create(@Body() dto: CreateTipoCampanhaDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar tipos de campanha' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar tipo de campanha por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Atualizar tipo de campanha' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTipoCampanhaDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Inativar tipo de campanha' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
