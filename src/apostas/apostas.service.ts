import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { StatusCampanha } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateApostaDto } from './dto/create-aposta.dto';

@Injectable()
export class ApostasService {
  constructor(private prisma: PrismaService) {}

  async create(usuarioId: number, dto: CreateApostaDto) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: usuarioId },
    });

    if (!usuario || usuario.status !== 'ATIVO') {
      throw new BadRequestException(
        'Usuario inativo nao pode realizar apostas',
      );
    }

    const opcao = await this.prisma.campanhaOpcao.findUnique({
      where: { id: dto.campanha_opcao_id },
      include: { campanha: true },
    });

    if (!opcao) {
      throw new NotFoundException('Opcao de campanha nao encontrada');
    }

    if (opcao.status !== 'ATIVO') {
      throw new BadRequestException('Opcao de campanha inativa');
    }

    if (opcao.campanha.status !== StatusCampanha.ABERTA) {
      throw new BadRequestException(
        'Campanha nao esta aberta para participacao',
      );
    }

    const meioPagamento = await this.prisma.meioPagamento.findUnique({
      where: { id: dto.meio_pagamento_id },
    });

    if (!meioPagamento || meioPagamento.status !== 'ATIVO') {
      throw new BadRequestException('Meio de pagamento invalido ou inativo');
    }

    if (meioPagamento.exige_comprovante && !dto.comprovante) {
      throw new BadRequestException(
        'Comprovante obrigatorio para este meio de pagamento',
      );
    }

    return this.prisma.aposta.create({
      data: {
        usuario_id: usuarioId,
        campanha_opcao_id: dto.campanha_opcao_id,
        meio_pagamento_id: dto.meio_pagamento_id,
        comprovante: dto.comprovante,
      },
      include: {
        usuario: {
          select: {
            id: true,
            nome: true,
            email: true,
          },
        },
        meio_pagamento: true,
        campanha_opcao: {
          include: { campanha: true },
        },
      },
    });
  }

  findAll(usuarioId?: number) {
    return this.prisma.aposta.findMany({
      where: usuarioId ? { usuario_id: usuarioId } : undefined,
      include: {
        usuario: {
          select: { id: true, nome: true, email: true },
        },
        meio_pagamento: true,
        campanha_opcao: {
          include: { campanha: true },
        },
      },
      orderBy: { dt_criacao: 'desc' },
    });
  }

  async findOne(id: number) {
    const aposta = await this.prisma.aposta.findUnique({
      where: { id },
      include: {
        usuario: {
          select: { id: true, nome: true, email: true },
        },
        meio_pagamento: true,
        campanha_opcao: {
          include: { campanha: true },
        },
      },
    });

    if (!aposta) {
      throw new NotFoundException('Aposta nao encontrada');
    }

    return aposta;
  }
}
