import { PrismaClient, StatusCampanha, TipoUsuario } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const senhaAdmin = await bcrypt.hash('admin123', 10);
  const senhaLeonardo = await bcrypt.hash('123456', 10);

  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@bolao.com' },
    update: {},
    create: {
      nome: 'Administrador',
      cpf: '11111111111',
      email: 'admin@bolao.com',
      telefone: '11999990000',
      senha: senhaAdmin,
      tipo_usuario: TipoUsuario.ADMIN,
    },
  });

  await prisma.usuario.deleteMany({
    where: { email: 'joao@bolao.com' },
  });

  const leonardo = await prisma.usuario.upsert({
    where: { email: 'leonardo@hotmail.com' },
    update: {
      nome: 'Leonardo',
      senha: senhaLeonardo,
      cpf: '22222222222',
      telefone: '11988887777',
      tipo_usuario: TipoUsuario.APOSTADOR,
    },
    create: {
      nome: 'Leonardo',
      cpf: '22222222222',
      email: 'leonardo@hotmail.com',
      telefone: '11988887777',
      senha: senhaLeonardo,
      tipo_usuario: TipoUsuario.APOSTADOR,
    },
  });

  const pix = await prisma.meioPagamento.upsert({
    where: { id: 1 },
    update: {},
    create: {
      descricao: 'PIX',
      exige_comprovante: true,
    },
  });

  await prisma.meioPagamento.upsert({
    where: { id: 2 },
    update: {},
    create: {
      descricao: 'Dinheiro',
      exige_comprovante: false,
    },
  });

  const tipoCopa = await prisma.tipoCampanha.upsert({
    where: { id: 1 },
    update: {},
    create: { descricao: 'Copa do Mundo FIFA' },
  });

  const campanha = await prisma.campanha.upsert({
    where: { codigo_campanha: 'COPA2026-BR-AR' },
    update: {},
    create: {
      nome: 'Brasil x Argentina - Semifinal',
      dt_inicio: new Date('2026-06-10'),
      dt_fim: new Date('2026-07-15'),
      taxa_operacional: 5.0,
      valor_bolao: 50.0,
      tipo_campanha_id: tipoCopa.id,
      codigo_campanha: 'COPA2026-BR-AR',
      status: StatusCampanha.ABERTA,
    },
  });

  await prisma.campanhaOpcao.upsert({
    where: {
      campanha_id_descricao: {
        campanha_id: campanha.id,
        descricao: 'Brasil vence',
      },
    },
    update: {},
    create: {
      descricao: 'Brasil vence',
      campanha_id: campanha.id,
    },
  });

  await prisma.campanhaOpcao.upsert({
    where: {
      campanha_id_descricao: {
        campanha_id: campanha.id,
        descricao: 'Argentina vence',
      },
    },
    update: {},
    create: {
      descricao: 'Argentina vence',
      campanha_id: campanha.id,
    },
  });

  console.log('Seed concluido. Admin:', admin.email, '| Senha: admin123');
  console.log('Apostador:', leonardo.email, '| Senha: 123456');
  console.log('Meio pagamento PIX id:', pix.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
