import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '@/prisma.service';
import { EventRequest, EventResponse } from '@/dto';

@Injectable()
export class EventsService {
  constructor(private readonly prismaService: PrismaService) {}

  async getEvents(): Promise<EventResponse[]> {
    return this.prismaService.events.findMany();
  }

  async getEvent(id: number): Promise<EventResponse | null> {
    const event = await this.prismaService.events.findUnique({
      where: { id },
    });
    if (!event) {
      throw new NotFoundException('Мероприятие не найдено');
    }

    return event;
  }

  async createEvent(event: EventRequest): Promise<EventResponse> {
    return this.prismaService.events.create({
      data: event,
    });
  }
}
