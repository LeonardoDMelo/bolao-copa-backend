import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

const usuarioSelect = {
  id: true,
  nome: true,
  cpf: true,
  email: true,
  telefone: true,
  tipo_usuario: true,
  status: true,
};

@Injectable()
export class UsuariosService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUsuarioDto) {
    const existente = await this.prisma.usuario.findFirst({
      where: { OR: [{ email: dto.email }, { cpf: dto.cpf }] },
    });

    if (existente) {
      throw new ConflictException('CPF ou email ja cadastrado');
    }

    const senhaHash = await bcrypt.hash(dto.senha, 10);

    return this.prisma.usuario.create({
      data: { ...dto, senha: senhaHash },
      select: usuarioSelect,
    });
  }

  findAll() {
    return this.prisma.usuario.findMany({ select: usuarioSelect });
  }

  async findOne(id: number) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id },
      select: usuarioSelect,
    });

    if (!usuario) {
      throw new NotFoundException('Usuario nao encontrado');
    }

    return usuario;
  }

  async update(id: number, dto: UpdateUsuarioDto) {
    await this.findOne(id);

    if (dto.email || dto.cpf) {
      const conflito = await this.prisma.usuario.findFirst({
        where: {
          AND: [
            { id: { not: id } },
            { OR: [{ email: dto.email }, { cpf: dto.cpf }] },
          ],
        },
      });

      if (conflito) {
        throw new ConflictException('CPF ou email ja cadastrado');
      }
    }

    return this.prisma.usuario.update({
      where: { id },
      data: dto,
      select: usuarioSelect,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.usuario.update({
      where: { id },
      data: { status: 'INATIVO' },
      select: usuarioSelect,
    });
  }
}
