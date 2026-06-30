import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTipoCampanhaDto } from './dto/create-tipo-campanha.dto';
import { UpdateTipoCampanhaDto } from './dto/update-tipo-campanha.dto';

@Injectable()
export class TiposCampanhaService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateTipoCampanhaDto) {
    return this.prisma.tipoCampanha.create({ data: dto });
  }

  findAll() {
    return this.prisma.tipoCampanha.findMany();
  }

  async findOne(id: number) {
    const tipo = await this.prisma.tipoCampanha.findUnique({ where: { id } });
    if (!tipo) throw new NotFoundException('Tipo de campanha nao encontrado');
    return tipo;
  }

  async update(id: number, dto: UpdateTipoCampanhaDto) {
    await this.findOne(id);
    return this.prisma.tipoCampanha.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.tipoCampanha.update({
      where: { id },
      data: { status: 'INATIVO' },
    });
  }
}
