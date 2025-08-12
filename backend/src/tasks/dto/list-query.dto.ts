import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsIn, IsOptional, IsString } from 'class-validator'

export class ListQueryDto {
    @ApiPropertyOptional({ enum: ['all', 'done', 'pending'], default: 'all' })
    @IsIn(['all', 'done', 'pending'])
    @IsOptional()
    status?: 'all' | 'done' | 'pending' = 'all'

    @ApiPropertyOptional({
        description: 'Sort format: field:direction',
        example: 'createdAt:desc',
    })
    @IsString()
    @IsOptional()
    sort?: string // e.g., 'createdAt:desc' or 'createdAt:asc'
}
