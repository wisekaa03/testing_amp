import { Module } from '@nestjs/common';

import { PrismaService } from './prisma.service';

import { EventsController } from './controller/events.controller';
import { BookingsController } from './controller/bookings.controller';
import { BookingsService } from './service/bookings.service';
import { EventsService } from './service/events.service';

@Module({
  imports: [],
  controllers: [BookingsController, EventsController],
  providers: [PrismaService, BookingsService, EventsService],
})
export class AppModule {}
