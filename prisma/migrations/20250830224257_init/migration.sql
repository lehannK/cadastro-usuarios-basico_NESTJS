-- CreateEnum
CREATE TYPE "public"."nivel_acesso" AS ENUM ('ADMIN', 'USER');

-- CreateTable
CREATE TABLE "public"."pessoas" (
    "id" SERIAL NOT NULL,
    "public_id" VARCHAR(36) NOT NULL,
    "nome" VARCHAR(255) NOT NULL,
    "sobrenome" VARCHAR(255) NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pessoas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."usuarios" (
    "id" SERIAL NOT NULL,
    "public_id" VARCHAR(36) NOT NULL,
    "pessoa_id" INTEGER NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "senha" VARCHAR(255) NOT NULL,
    "nivel_acesso" "public"."nivel_acesso" NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "pessoas_public_id_key" ON "public"."pessoas"("public_id");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_public_id_key" ON "public"."usuarios"("public_id");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_pessoa_id_key" ON "public"."usuarios"("pessoa_id");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_email_key" ON "public"."usuarios"("email");

-- AddForeignKey
ALTER TABLE "public"."usuarios" ADD CONSTRAINT "usuarios_pessoa_id_fkey" FOREIGN KEY ("pessoa_id") REFERENCES "public"."pessoas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
