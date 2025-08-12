import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsISO8601 } from 'class-validator';

export class CreateTaskDto {
    @ApiProperty({ example: 'Buy milk' })
    @IsString()
    @IsNotEmpty()
    title!: string;

    @ApiPropertyOptional({ example: '2% milk at 7-11' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ example: '2025-08-15T17:00:00.000Z', description: 'ISO 8601' })
    @IsISO8601()
    @IsOptional()
    deadline?: string;
}
