import { Body, Controller, Get, Post } from '@nestjs/common';
import { QueueService } from './queue.service.js';
import { Can } from '@nestjs/authorization';
import { QueuePolicy } from './queue.policy.js';
import { CurrentUser } from '@nestjs/authentication';
import { CreateQueueDto } from '../dto/queues.dto/create-queue-dto.js';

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

  @Post('queue')
  @Can(QueuePolicy, 'manageOwnTickets')
  async create(@Body() dto: CreateQueueDto, studentId: number) {
    return this.queueService.create(dto, studentId);
  }
}
