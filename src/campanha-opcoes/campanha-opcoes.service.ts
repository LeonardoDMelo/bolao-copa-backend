import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { StatusCampanha } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCampanhaOpcaoDto } from './dto/create-campanha-opcao.dto';
import { UpdateCampanhaOpcaoDto } from './dto/update-campanha-opcao.dto';

@Injectable()
export class CampanhaOpcoesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateCampanhaOpcaoDto) {
    const campanha = await this.prisma.campanha.findUnique({
      where: { id: dto.campanha_id },
    });

    if (!campanha) {
      throw new BadRequestException('Campanha invalida');
    }

    try {
      return await this.prisma.campanhaOpcao.create({ data: dto });
    } catch {
      throw new ConflictException(
        'Ja existe uma opcao com esta descricao nesta campanha',
      );
    }
  }

  findAll(campanhaId?: number) {
    return this.prisma.campanhaOpcao.findMany({
      where: campanhaId ? { campanha_id: campanhaId } : undefined,
      include: { campanha: true },
    });
  }

  async findOne(id: number) {
    const opcao = await this.prisma.campanhaOpcao.findUnique({
      where: { id },
      include: { campanha: true },
    });

    if (!opcao) {
      throw new NotFoundException('Opcao de campanha nao encontrada');
    }

    return opcao;
  }

  async update(id: number, dto: UpdateCampanhaOpcaoDto) {
    await this.findOne(id);

    try {
      return await this.prisma.campanhaOpcao.update({
        where: { id },
        data: dto,
        include: { campanha: true },
      });
    } catch {
      throw new ConflictException(
        'Ja existe uma opcao com esta descricao nesta campanha',
      );
    }
  }

  async definirResultadoFinal(id: number) {
    const opcao = await this.findOne(id);
    const campanha = opcao.campanha;

    if (
      campanha.status !== StatusCampanha.ENCERRADA &&
      campanha.status !== StatusCampanha.APURADA
    ) {
      throw new BadRequestException(
        'Resultado final so pode ser definido em campanha encerrada ou apurada',
      );
    }

    await this.prisma.$transaction([
      this.prisma.campanhaOpcao.updateMany({
        where: { campanha_id: campanha.id },
        data: { eh_resultado_final: false },
      }),
      this.prisma.campanhaOpcao.update({
        where: { id },
        data: { eh_resultado_final: true },
      }),
      this.prisma.campanha.update({
        where: { id: campanha.id },
        data: { status: StatusCampanha.APURADA },
      }),
    ]);

    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.campanhaOpcao.update({
      where: { id },
      data: { status: 'INATIVO' },
      include: { campanha: true },
    });
  }
}
