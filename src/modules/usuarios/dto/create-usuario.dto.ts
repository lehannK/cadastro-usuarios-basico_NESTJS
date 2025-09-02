import { NivelAcesso } from '@prisma/client';
import { Transform } from 'class-transformer';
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
  @Transform(({ value }) => +value)
  pessoaId!: number;

  @IsEmail()
  @Transform(({ value }: { value: string }) => value?.toLowerCase())
  email!: string;

  @IsString()
  @MinLength(6)
  @MaxLength(50)
  senha!: string;

  @IsEnum(NivelAcesso)
  nivelAcesso!: NivelAcesso;
}
