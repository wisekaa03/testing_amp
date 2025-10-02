import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';

import { PrismaService } from '@/prisma.service';
import { ReserveRequest } from '@/dto';
import { BookingsService } from './bookings.service';

describe('BookingsService', () => {
  let service: BookingsService;

  const mockPrismaService = {
    events: {
      findUnique: jest.fn(),
    },
    bookings: {
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingsService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<BookingsService>(BookingsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('reserve', () => {
    const mockReserveRequest: ReserveRequest = {
      event_id: 1,
      user_id: 'user123',
    };

    const mockEvent = {
      id: 1,
      total_seats: 10,
      Bookings: [
        { id: 1, event_id: 1, user_id: 'user456' },
        { id: 2, event_id: 1, user_id: 'user789' },
      ],
    };

    it('should successfully create a booking when event exists and has available seats', async () => {
      const mockBooking = {
        event_id: 1,
        user_id: 'user123',
      };

      mockPrismaService.events.findUnique.mockResolvedValue(mockEvent);
      mockPrismaService.bookings.create.mockResolvedValue(mockBooking);

      const result = await service.reserve(mockReserveRequest);

      expect(mockPrismaService.events.findUnique).toHaveBeenCalledWith({
        where: { id: mockReserveRequest.event_id },
        include: { Bookings: true },
      });
      expect(mockPrismaService.bookings.create).toHaveBeenCalledWith({
        data: {
          event_id: mockReserveRequest.event_id,
          user_id: mockReserveRequest.user_id,
        },
      });
      expect(result).toEqual(mockBooking);
    });

    it('should throw NotFoundException when event is not found', async () => {
      mockPrismaService.events.findUnique.mockResolvedValue(null);

      await expect(service.reserve(mockReserveRequest)).rejects.toThrow(
        new NotFoundException('Мероприятие не найдено'),
      );

      expect(mockPrismaService.events.findUnique).toHaveBeenCalledWith({
        where: { id: mockReserveRequest.event_id },
        include: { Bookings: true },
      });
      expect(mockPrismaService.bookings.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when event is sold out', async () => {
      const soldOutEvent = {
        ...mockEvent,
        total_seats: 2,
        Bookings: [
          { id: 1, event_id: 1, user_id: 'user456' },
          { id: 2, event_id: 1, user_id: 'user789' },
        ],
      };

      mockPrismaService.events.findUnique.mockResolvedValue(soldOutEvent);

      await expect(service.reserve(mockReserveRequest)).rejects.toThrow(
        new BadRequestException('Мероприятие закончилось'),
      );

      expect(mockPrismaService.events.findUnique).toHaveBeenCalledWith({
        where: { id: mockReserveRequest.event_id },
        include: { Bookings: true },
      });
      expect(mockPrismaService.bookings.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when user already has a booking', async () => {
      const eventWithUserBooking = {
        ...mockEvent,
        Bookings: [
          { id: 1, event_id: 1, user_id: 'user123' },
          { id: 2, event_id: 1, user_id: 'user456' },
        ],
      };

      mockPrismaService.events.findUnique.mockResolvedValue(eventWithUserBooking);

      await expect(service.reserve(mockReserveRequest)).rejects.toThrow(
        new BadRequestException('Вы уже забронировали место на этом мероприятии'),
      );

      expect(mockPrismaService.events.findUnique).toHaveBeenCalledWith({
        where: { id: mockReserveRequest.event_id },
        include: { Bookings: true },
      });
      expect(mockPrismaService.bookings.create).not.toHaveBeenCalled();
    });
  });
});
