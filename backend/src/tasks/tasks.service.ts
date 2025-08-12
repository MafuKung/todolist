import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateTaskDto } from './dto/create-task.dto'
import { UpdateTaskDto } from './dto/update-task.dto'
import { ListQueryDto } from './dto/list-query.dto'
import { Prisma } from '@prisma/client';

@Injectable()
export class TasksService {
    constructor(private readonly prisma: PrismaService) { }

    create(data: CreateTaskDto) {
        const { deadline, ...rest } = data;
        return this.prisma.task.create({
            data: {
                ...rest,
                ...(deadline ? { deadline: new Date(deadline) } : {}),
            },
        });
    }

    async findAll(query: ListQueryDto) {
        const where =
            (query.status && query.status !== 'all'
                ? { status: query.status }
                : {}) as Prisma.TaskWhereInput;

        let orderBy: Record<string, 'asc' | 'desc'> = { createdAt: 'desc' };
        if (query.sort) {
            const [field, dir] = query.sort.split(':');
            if (['createdAt', 'updatedAt','deadline'].includes(field) && ['asc', 'desc'].includes(dir)) {
                orderBy = { [field]: dir as 'asc' | 'desc' };
            }
        }

        return this.prisma.task.findMany({ where, orderBy });
    }

    async findOne(id: number) {
        const item = await this.prisma.task.findUnique({ where: { id } })
        if (!item) throw new NotFoundException('Task not found')
        return item
    }

    async update(id: number, data: UpdateTaskDto) {
        await this.findOne(id) // ensure exists
        const { deadline, ...rest } = data;
        return this.prisma.task.update({
            where: { id },
            data: {
                ...rest,
                ...(typeof deadline !== 'undefined'
                    ? { deadline: deadline ? new Date(deadline) : null }
                    : {}),
            },
        });
    }

    async remove(id: number) {
        await this.findOne(id)
        await this.prisma.task.delete({ where: { id } })
        return { ok: true }
    }
}
