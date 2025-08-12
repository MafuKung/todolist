import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ListQueryDto } from './dto/list-query.dto';

@ApiTags('tasks')
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOkResponse({ description: 'Create a new task' })
  create(@Body() body: CreateTaskDto) {
    return this.tasksService.create(body);
  }

  @Get()
  @ApiOkResponse({ description: 'List tasks with filter/sort' })
  findAll(@Query() query: ListQueryDto) {
    return this.tasksService.findAll(query);
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Get a task by id' })
  findOne(@Param('id') id: string) {
    return this.tasksService.findOne(+id);
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'Update a task' })
  update(@Param('id') id: string, @Body() body: UpdateTaskDto) {
    return this.tasksService.update(+id, body);
  }

  @Delete(':id')
  @ApiOkResponse({ description: 'Delete a task' })
  remove(@Param('id') id: string) {
    return this.tasksService.remove(+id);
  }
}
