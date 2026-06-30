import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';
import { StatusCampanha } from '@prisma/client';

export class CreateCampanhaDto {
  @ApiProperty({ example: 'Brasil x Argentina - Final' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: '2026-07-01' })
  @IsDateString()
  dt_inicio: string;

  @ApiProperty({ example: '2026-07-15' })
  @IsDateString()
  dt_fim: string;

  @ApiProperty({ example: 5.0 })
  @IsNumber()
  @Min(0)
  taxa_operacional: number;

  @ApiProperty({ example: 50.0 })
  @IsNumber()
  @IsPositive()
  valor_bolao: number;

  @ApiProperty()
  @IsInt()
  @IsPositive()
  tipo_campanha_id: number;

  @ApiProperty({ example: 'COPA2026-FINAL' })
  @IsString()
  @IsNotEmpty()
  codigo_campanha: string;

  @ApiPropertyOptional({ enum: StatusCampanha })
  @IsOptional()
  @IsEnum(StatusCampanha)
  status?: StatusCampanha;
}
