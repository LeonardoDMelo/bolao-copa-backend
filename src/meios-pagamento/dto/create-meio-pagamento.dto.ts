import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { StatusGeral } from '@prisma/client';

export class CreateMeioPagamentoDto {
  @ApiProperty({ example: 'PIX' })
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiPropertyOptional({ enum: StatusGeral })
  @IsOptional()
  @IsEnum(StatusGeral)
  status?: StatusGeral;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  exige_comprovante?: boolean;
}
