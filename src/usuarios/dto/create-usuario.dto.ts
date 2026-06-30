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
import { StatusGeral, TipoUsuario } from '@prisma/client';

export class CreateUsuarioDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: '12345678901' })
  @IsString()
  @Matches(/^\d{11}$/)
  cpf: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  telefone?: string;

  @ApiProperty()
  @IsString()
  @MinLength(6)
  senha: string;

  @ApiPropertyOptional({ enum: TipoUsuario })
  @IsOptional()
  @IsEnum(TipoUsuario)
  tipo_usuario?: TipoUsuario;

  @ApiPropertyOptional({ enum: StatusGeral })
  @IsOptional()
  @IsEnum(StatusGeral)
  status?: StatusGeral;
}
