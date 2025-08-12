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
        return this.prisma.task.create({ data })
    }

    async findAll(query: ListQueryDto) {
        // filter
        const where: Prisma.TaskWhereInput =
            query.status && query.status !== 'all'
                ? { done: query.status === 'done' }
                : {}

        // sort
        let orderBy: Record<string, 'asc' | 'desc'> = { createdAt: 'desc' }
        if (query.sort) {
            const [field, dir] = query.sort.split(':')
            if (['createdAt', 'updatedAt'].includes(field) && ['asc', 'desc'].includes(dir)) {
                orderBy = { [field]: dir as 'asc' | 'desc' }
            }
        }

        return this.prisma.task.findMany({ where, orderBy })
    }



    async findOne(id: number) {
        const item = await this.prisma.task.findUnique({ where: { id } })
        if (!item) throw new NotFoundException('Task not found')
        return item
    }

    async update(id: number, data: UpdateTaskDto) {
        await this.findOne(id) // ensure exists
        return this.prisma.task.update({ where: { id }, data })
    }

    async remove(id: number) {
        await this.findOne(id)
        await this.prisma.task.delete({ where: { id } })
        return { ok: true }
    }
}
