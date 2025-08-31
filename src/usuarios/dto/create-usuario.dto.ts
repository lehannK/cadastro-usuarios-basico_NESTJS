import { NivelAcesso } from '@prisma/client';
import {
  IsInt,
  IsEmail,
  IsEnum,
  IsString,
  MinLength,
  MaxLength,
  IsPositive,
} from 'class-validator';

export class CreateUsuarioDto {
  @IsInt()
  @IsPositive()
  pessoaId!: number;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  @MaxLength(50)
  senha!: string;

  @IsEnum(NivelAcesso)
  nivelAcesso!: NivelAcesso;
}
