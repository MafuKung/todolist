import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsIn, IsOptional, IsString } from 'class-validator'

export class ListQueryDto {
  @ApiPropertyOptional({ enum: ['all', 'done', 'undone'], default: 'all' })
  @IsIn(['all', 'done', 'undone'])
  @IsOptional()
  status?: 'all' | 'done' | 'undone' = 'all'

  @ApiPropertyOptional({
    description: 'Sort format: field:direction',
    example: 'createdAt:desc',
  })
  @IsString()
  @IsOptional()
  sort?: string // e.g., 'createdAt:desc' or 'createdAt:asc'
}
