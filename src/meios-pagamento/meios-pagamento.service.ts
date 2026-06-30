import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMeioPagamentoDto } from './dto/create-meio-pagamento.dto';
import { UpdateMeioPagamentoDto } from './dto/update-meio-pagamento.dto';

@Injectable()
export class MeiosPagamentoService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateMeioPagamentoDto) {
    return this.prisma.meioPagamento.create({ data: dto });
  }

  findAll() {
    return this.prisma.meioPagamento.findMany();
  }

  async findOne(id: number) {
    const meio = await this.prisma.meioPagamento.findUnique({ where: { id } });
    if (!meio) throw new NotFoundException('Meio de pagamento nao encontrado');
    return meio;
  }

  async update(id: number, dto: UpdateMeioPagamentoDto) {
    await this.findOne(id);
    return this.prisma.meioPagamento.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.meioPagamento.update({
      where: { id },
      data: { status: 'INATIVO' },
    });
  }
}
