import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { StatusCampanha } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCampanhaDto } from './dto/create-campanha.dto';
import { UpdateCampanhaDto } from './dto/update-campanha.dto';

@Injectable()
export class CampanhasService {
  constructor(private prisma: PrismaService) {}

  private validateDates(dtInicio: string | Date, dtFim: string | Date) {
    const inicio = new Date(dtInicio);
    const fim = new Date(dtFim);

    if (fim < inicio) {
      throw new BadRequestException(
        'Data fim deve ser maior ou igual a data inicio',
      );
    }
  }

  async create(dto: CreateCampanhaDto) {
    this.validateDates(dto.dt_inicio, dto.dt_fim);

    const tipo = await this.prisma.tipoCampanha.findUnique({
      where: { id: dto.tipo_campanha_id },
    });

    if (!tipo || tipo.status !== 'ATIVO') {
      throw new BadRequestException('Tipo de campanha invalido ou inativo');
    }

    const existente = await this.prisma.campanha.findUnique({
      where: { codigo_campanha: dto.codigo_campanha },
    });

    if (existente) {
      throw new ConflictException('Codigo de campanha ja cadastrado');
    }

    return this.prisma.campanha.create({
      data: {
        ...dto,
        dt_inicio: new Date(dto.dt_inicio),
        dt_fim: new Date(dto.dt_fim),
        status: dto.status ?? StatusCampanha.ABERTA,
      },
      include: { tipo_campanha: true, opcoes: true },
    });
  }

  findAll() {
    return this.prisma.campanha.findMany({
      include: { tipo_campanha: true, opcoes: true },
      orderBy: { dt_inicio: 'desc' },
    });
  }

  async findOne(id: number) {
    const campanha = await this.prisma.campanha.findUnique({
      where: { id },
      include: { tipo_campanha: true, opcoes: true },
    });

    if (!campanha) {
      throw new NotFoundException('Campanha nao encontrada');
    }

    return campanha;
  }

  async update(id: number, dto: UpdateCampanhaDto) {
    const campanha = await this.findOne(id);

    const dtInicio = dto.dt_inicio ?? campanha.dt_inicio;
    const dtFim = dto.dt_fim ?? campanha.dt_fim;
    this.validateDates(dtInicio, dtFim);

    if (dto.codigo_campanha) {
      const existente = await this.prisma.campanha.findFirst({
        where: {
          codigo_campanha: dto.codigo_campanha,
          id: { not: id },
        },
      });

      if (existente) {
        throw new ConflictException('Codigo de campanha ja cadastrado');
      }
    }

    if (dto.tipo_campanha_id) {
      const tipo = await this.prisma.tipoCampanha.findUnique({
        where: { id: dto.tipo_campanha_id },
      });

      if (!tipo) {
        throw new BadRequestException('Tipo de campanha invalido');
      }
    }

    return this.prisma.campanha.update({
      where: { id },
      data: {
        ...dto,
        dt_inicio: dto.dt_inicio ? new Date(dto.dt_inicio) : undefined,
        dt_fim: dto.dt_fim ? new Date(dto.dt_fim) : undefined,
      },
      include: { tipo_campanha: true, opcoes: true },
    });
  }

  async encerrar(id: number) {
    const campanha = await this.findOne(id);

    if (campanha.status !== StatusCampanha.ABERTA) {
      throw new BadRequestException(
        'Somente campanhas abertas podem ser encerradas',
      );
    }

    return this.prisma.campanha.update({
      where: { id },
      data: { status: StatusCampanha.ENCERRADA },
      include: { tipo_campanha: true, opcoes: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.campanha.update({
      where: { id },
      data: { status: StatusCampanha.INATIVA },
      include: { tipo_campanha: true, opcoes: true },
    });
  }

  isCampanhaAberta(status: StatusCampanha): boolean {
    return status === StatusCampanha.ABERTA;
  }
}
