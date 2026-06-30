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
import { CampanhasService } from './campanhas.service';
import { CreateCampanhaDto } from './dto/create-campanha.dto';
import { UpdateCampanhaDto } from './dto/update-campanha.dto';

@ApiTags('Campanhas')
@ApiBearerAuth()
@Controller('campanhas')
export class CampanhasController {
  constructor(private service: CampanhasService) {}

  @Post()
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Criar campanha (ADMIN)' })
  create(@Body() dto: CreateCampanhaDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar campanhas' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar campanha por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Atualizar campanha (ADMIN)' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCampanhaDto,
  ) {
    return this.service.update(id, dto);
  }

  @Patch(':id/encerrar')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Encerrar campanha para captacao (ADMIN)' })
  encerrar(@Param('id', ParseIntPipe) id: number) {
    return this.service.encerrar(id);
  }

  @Delete(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Inativar campanha (ADMIN)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
