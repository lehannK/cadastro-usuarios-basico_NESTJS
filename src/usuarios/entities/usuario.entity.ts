export class Usuario {
  constructor(
    readonly pessoaId: number,
    readonly email: string,
    readonly senha: string,
    readonly nivelAcesso: string,
  ) {}
}
