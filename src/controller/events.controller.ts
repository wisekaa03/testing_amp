import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { EventRequest, EventResponse } from '@/dto';
import { EventsService } from '@/service/events.service';

@ApiTags('Events')
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  @ApiOperation({
    summary: 'Получение всех мероприятий',
  })
  @ApiResponse({
    status: 200,
    description: 'Успешный ответ',
    type: EventResponse,
    isArray: true,
  })
  async getEvents(): Promise<EventResponse[]> {
    return this.eventsService.getEvents();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Получение мероприятия по id',
  })
  @ApiResponse({
    status: 200,
    description: 'Успешный ответ',
    type: EventResponse,
  })
  async getEvent(@Param('id', ParseIntPipe) id: number): Promise<EventResponse> {
    return this.eventsService.getEvent(id);
  }

  @Post()
  @ApiOperation({
    summary: 'Создание мероприятия',
  })
  @ApiResponse({
    status: 201,
    description: 'Успешный ответ',
    type: EventResponse,
  })
  async createEvent(@Body() body: EventRequest): Promise<EventResponse> {
    return this.eventsService.createEvent(body);
  }
}
