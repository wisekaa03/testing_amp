import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { BookingsService } from '../service/bookings.service';
import { ReserveRequest } from '../dto/request';
import { ReserveResponse } from '../dto/response';

@ApiTags('Bookings')
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post('reserve')
  @ApiOperation({
    operationId: 'reserve',
    summary: 'Бронирование места на мероприятии',
  })
  @ApiResponse({
    status: 201,
    description: 'Успешный ответ',
    type: ReserveResponse,
  })
  async reserve(@Body() body: ReserveRequest): Promise<ReserveResponse> {
    return this.bookingsService.reserve(body);
  }
}
