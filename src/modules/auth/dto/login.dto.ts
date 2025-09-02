import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail()
  @Transform(({ value }: { value: string }) => value?.toLowerCase())
  email!: string;

  @IsString()
  @IsNotEmpty()
  senha!: string;
}
