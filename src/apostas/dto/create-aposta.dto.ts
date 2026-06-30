import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsPositive, IsString } from 'class-validator';

export class CreateApostaDto {
  @ApiProperty()
  @IsInt()
  @IsPositive()
  campanha_opcao_id: number;

  @ApiProperty()
  @IsInt()
  @IsPositive()
  meio_pagamento_id: number;

  @ApiPropertyOptional({ example: 'comprovante-pix-123' })
  @IsOptional()
  @IsString()
  comprovante?: string;
}
