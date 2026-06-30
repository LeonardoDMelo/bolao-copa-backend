-- CreateEnum
CREATE TYPE "StatusGeral" AS ENUM ('ATIVO', 'INATIVO');

-- CreateEnum
CREATE TYPE "TipoUsuario" AS ENUM ('ADMIN', 'APOSTADOR');

-- CreateEnum
CREATE TYPE "StatusCampanha" AS ENUM ('ABERTA', 'ENCERRADA', 'APURADA', 'INATIVA');

-- CreateEnum
CREATE TYPE "StatusAposta" AS ENUM ('PENDENTE', 'CONFIRMADA', 'CANCELADA');

-- CreateTable
CREATE TABLE "tipo_campanha" (
    "id" SERIAL NOT NULL,
    "descricao" TEXT NOT NULL,
    "status" "StatusGeral" NOT NULL DEFAULT 'ATIVO',

    CONSTRAINT "tipo_campanha_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campanha" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "dt_inicio" DATE NOT NULL,
    "dt_fim" DATE NOT NULL,
    "taxa_operacional" DECIMAL(10,2) NOT NULL,
    "valor_bolao" DECIMAL(10,2) NOT NULL,
    "tipo_campanha_id" INTEGER NOT NULL,
    "codigo_campanha" TEXT NOT NULL,
    "status" "StatusCampanha" NOT NULL DEFAULT 'ABERTA',

    CONSTRAINT "campanha_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campanha_opcoes" (
    "id" SERIAL NOT NULL,
    "descricao" TEXT NOT NULL,
    "campanha_id" INTEGER NOT NULL,
    "eh_resultado_final" BOOLEAN NOT NULL DEFAULT false,
    "status" "StatusGeral" NOT NULL DEFAULT 'ATIVO',

    CONSTRAINT "campanha_opcoes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "usuario" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "cpf" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT,
    "tipo_usuario" "TipoUsuario" NOT NULL DEFAULT 'APOSTADOR',
    "senha" TEXT NOT NULL,
    "status" "StatusGeral" NOT NULL DEFAULT 'ATIVO',

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "meio_pagamento" (
    "id" SERIAL NOT NULL,
    "descricao" TEXT NOT NULL,
    "status" "StatusGeral" NOT NULL DEFAULT 'ATIVO',
    "exige_comprovante" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "meio_pagamento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aposta" (
    "id" SERIAL NOT NULL,
    "usuario_id" INTEGER NOT NULL,
    "dt_criacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "comprovante" TEXT,
    "meio_pagamento_id" INTEGER NOT NULL,
    "campanha_opcao_id" INTEGER NOT NULL,
    "status" "StatusAposta" NOT NULL DEFAULT 'PENDENTE',

    CONSTRAINT "aposta_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "campanha_codigo_campanha_key" ON "campanha"("codigo_campanha");

-- CreateIndex
CREATE UNIQUE INDEX "campanha_opcoes_campanha_id_descricao_key" ON "campanha_opcoes"("campanha_id", "descricao");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_cpf_key" ON "usuario"("cpf");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_email_key" ON "usuario"("email");

-- Partial unique index: maximo 1 resultado final por campanha
CREATE UNIQUE INDEX "unique_resultado_final_por_campanha"
ON "campanha_opcoes" ("campanha_id")
WHERE "eh_resultado_final" = true;

-- AddForeignKey
ALTER TABLE "campanha" ADD CONSTRAINT "campanha_tipo_campanha_id_fkey" FOREIGN KEY ("tipo_campanha_id") REFERENCES "tipo_campanha"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "campanha_opcoes" ADD CONSTRAINT "campanha_opcoes_campanha_id_fkey" FOREIGN KEY ("campanha_id") REFERENCES "campanha"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aposta" ADD CONSTRAINT "aposta_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aposta" ADD CONSTRAINT "aposta_meio_pagamento_id_fkey" FOREIGN KEY ("meio_pagamento_id") REFERENCES "meio_pagamento"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aposta" ADD CONSTRAINT "aposta_campanha_opcao_id_fkey" FOREIGN KEY ("campanha_opcao_id") REFERENCES "campanha_opcoes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
