import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QueueEntity } from './queue.entity.js';
import { UserEntity } from '../users/user.entity.js';
import { QueueService } from './queue.service.js';
import { QueuePolicy } from './queue.policy.js';
import { QueueController } from './queue.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([QueueEntity, UserEntity])],
  controllers: [QueueController],
  providers: [QueueService, QueuePolicy],
})
export class QueueModule {}
