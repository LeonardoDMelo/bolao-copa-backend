import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';
import { TipoUsuario } from '@prisma/client';

export class RegisterDto {
  @ApiProperty({ example: 'Joao Silva' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: '12345678901' })
  @IsString()
  @Matches(/^\d{11}$/, { message: 'CPF deve conter 11 digitos' })
  cpf: string;

  @ApiProperty({ example: 'joao@email.com' })
  @IsEmail({}, { message: 'Email invalido' })
  email: string;

  @ApiPropertyOptional({ example: '11999999999' })
  @IsOptional()
  @IsString()
  telefone?: string;

  @ApiProperty({ example: 'senha123' })
  @IsString()
  @MinLength(6, { message: 'Senha deve ter no minimo 6 caracteres' })
  senha: string;

  @ApiPropertyOptional({ enum: TipoUsuario, default: TipoUsuario.APOSTADOR })
  @IsOptional()
  @IsEnum(TipoUsuario)
  tipo_usuario?: TipoUsuario;
}
