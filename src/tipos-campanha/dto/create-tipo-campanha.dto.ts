import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { StatusGeral } from '@prisma/client';

export class CreateTipoCampanhaDto {
  @ApiProperty({ example: 'Copa do Mundo' })
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiPropertyOptional({ enum: StatusGeral })
  @IsOptional()
  @IsEnum(StatusGeral)
  status?: StatusGeral;
}
