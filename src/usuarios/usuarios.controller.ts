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
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { UsuariosService } from './usuarios.service';

@ApiTags('Usuarios')
@ApiBearerAuth()
@Controller('usuarios')
export class UsuariosController {
  constructor(private usuariosService: UsuariosService) {}

  @Get('me')
  @ApiOperation({ summary: 'Perfil do usuario logado' })
  getProfile(@CurrentUser() user: { id: number }) {
    return this.usuariosService.findOne(user.id);
  }

  @Post()
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Criar usuario (ADMIN)' })
  create(@Body() dto: CreateUsuarioDto) {
    return this.usuariosService.create(dto);
  }

  @Get()
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Listar usuarios (ADMIN)' })
  findAll() {
    return this.usuariosService.findAll();
  }

  @Get(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Buscar usuario por ID (ADMIN)' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usuariosService.findOne(id);
  }

  @Patch(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Atualizar usuario (ADMIN)' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUsuarioDto,
  ) {
    return this.usuariosService.update(id, dto);
  }

  @Delete(':id')
  @Roles(TipoUsuario.ADMIN)
  @ApiOperation({ summary: 'Inativar usuario (ADMIN)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usuariosService.remove(id);
  }
}
