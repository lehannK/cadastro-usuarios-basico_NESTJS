import { JwtService } from '@nestjs/jwt';
import {
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { HashUtil } from 'src/common/utils/password.util';
import { USUARIOS_REPOSITORY } from '../usuarios/tokens/usuarios.tokens';
import type { IUsuariosRepository } from '../usuarios/interface/usuarios.interface';

type Payload = {
  sub: number;
  email: string;
};

@Injectable()
export class AuthService {
  constructor(
    @Inject(USUARIOS_REPOSITORY)
    private readonly usuariosService: IUsuariosRepository,
    private readonly jwtService: JwtService,
  ) {}

  async signIn(
    { email, senha }: LoginDto,
    remember: string,
  ): Promise<{ access_token: string }> {
    const usuario = await this.usuariosService.findByEmail(email);
    if (!usuario)
      throw new NotFoundException('Usuário não encontrado com este email');

    const isPasswordValid = await HashUtil.comparePassword(
      senha,
      usuario.senha,
    );
    if (!isPasswordValid)
      throw new UnauthorizedException('E-mail ou senha inválidos');

    const payload: Payload = { sub: usuario.id, email: usuario.email };

    const token = await this.jwtService.signAsync(payload, {
      expiresIn: remember === 'true' ? '7d' : '1d',
    });

    return { ...payload, access_token: token };
  }
}
