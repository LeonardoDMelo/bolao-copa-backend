import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsPositive, IsString } from 'class-validator';
import { StatusGeral } from '@prisma/client';

export class CreateCampanhaOpcaoDto {
  @ApiProperty({ example: 'Brasil vence' })
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiProperty()
  @IsInt()
  @IsPositive()
  campanha_id: number;

  @ApiPropertyOptional({ enum: StatusGeral })
  @IsOptional()
  @IsEnum(StatusGeral)
  status?: StatusGeral;
}
