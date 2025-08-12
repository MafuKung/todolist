import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString } from 'class-validator';

export class UpdateTaskDto {
  @ApiPropertyOptional({ example: 'Buy milk and bread' })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({ example: 'Whole wheat bread' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: 'done', enum: ['pending', 'done'] })
  @IsIn(['pending', 'done'])
  @IsOptional()
  status?: 'pending' | 'done';
}
