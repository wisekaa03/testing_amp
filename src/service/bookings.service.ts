import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '@/prisma.service';
import { ReserveRequest, ReserveResponse } from '@/dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prismaService: PrismaService) {}

  async reserve(body: ReserveRequest): Promise<ReserveResponse> {
    const event = await this.prismaService.events.findUnique({
      where: {
        id: body.event_id,
      },
      include: {
        Bookings: true,
      },
    });
    if (!event) {
      throw new NotFoundException('Мероприятие не найдено');
    }
    if (event.total_seats <= event.Bookings.length) {
      throw new BadRequestException('Мероприятие закончилось');
    }
    if (event.Bookings.some((booking) => booking.user_id === body.user_id)) {
      throw new BadRequestException('Вы уже забронировали место на этом мероприятии');
    }

    const booking = await this.prismaService.bookings.create({
      data: {
        event_id: body.event_id,
        user_id: body.user_id,
      },
    });

    return {
      event_id: booking.event_id,
      user_id: booking.user_id,
    };
  }
}
