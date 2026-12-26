import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { QueueService } from './queue.service.js';
import { Can } from '@nestjs/authorization';
import { QueuePolicy } from './queue.policy.js';
import { CurrentUser } from '@nestjs/authentication';
import { CreateQueueDto } from '../dto/queues.dto/create-queue-dto.js';
import { UserParamIdDto } from '../dto/user-param-id.dto/user-id-param.dto.js';

@Controller('queue')
export class QueueController {
  constructor(private readonly queueService: QueueService) {}
  @Get()
  @Can(QueuePolicy, 'manage')
  findAllQueues() {
    return this.queueService.findAll();
  }

  @Get('mine')
  @Can(QueuePolicy, 'manageOwnTickets')
  findOneTicket(@CurrentUser('id') studentId: number) {
    return this.queueService.findMine(studentId);
  }

  @Post()
  @Can(QueuePolicy, 'manageOwnTickets')
  create(@Body() dto: CreateQueueDto, @CurrentUser('id') studentId: number) {
    return this.queueService.create(dto, studentId);
  }

  @Patch(':id/assign')
  @Can(QueuePolicy, 'manage')
  assignTutor(
    @CurrentUser('id') tutorId: number,
    @Param() param: UserParamIdDto,
  ) {
    return this.queueService.assignTutor(tutorId, param.id);
  }
}
