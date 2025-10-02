import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';

import { BookingsController } from './bookings.controller';
import { BookingsService } from '@/service/bookings.service';
import { ReserveRequest, ReserveResponse } from '@/dto';

describe('BookingsController', () => {
  let controller: BookingsController;
  let bookingsService: BookingsService;

  const mockBookingsService = {
    reserve: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookingsController],
      providers: [
        {
          provide: BookingsService,
          useValue: mockBookingsService,
        },
      ],
    }).compile();

    controller = module.get<BookingsController>(BookingsController);
    bookingsService = module.get<BookingsService>(BookingsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('reserve', () => {
    const mockReserveRequest: ReserveRequest = {
      event_id: 1,
      user_id: 'user123',
    };

    const mockReserveResponse: ReserveResponse = {
      event_id: 1,
      user_id: 'user123',
    };

    it('should successfully create a booking', async () => {
      mockBookingsService.reserve.mockResolvedValue(mockReserveResponse);

      const result = await controller.reserve(mockReserveRequest);

      expect(bookingsService.reserve).toHaveBeenCalledWith(mockReserveRequest);
      expect(bookingsService.reserve).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockReserveResponse);
    });

    it('should pass through NotFoundException from service', async () => {
      const notFoundError = new NotFoundException('Event not found');
      mockBookingsService.reserve.mockRejectedValue(notFoundError);

      await expect(controller.reserve(mockReserveRequest)).rejects.toThrow(notFoundError);

      expect(bookingsService.reserve).toHaveBeenCalledWith(mockReserveRequest);
      expect(bookingsService.reserve).toHaveBeenCalledTimes(1);
    });

    it('should pass through BadRequestException from service', async () => {
      const badRequestError = new BadRequestException('Event is sold out');
      mockBookingsService.reserve.mockRejectedValue(badRequestError);

      await expect(controller.reserve(mockReserveRequest)).rejects.toThrow(badRequestError);

      expect(bookingsService.reserve).toHaveBeenCalledWith(mockReserveRequest);
      expect(bookingsService.reserve).toHaveBeenCalledTimes(1);
    });

    it('should handle different request data', async () => {
      const differentRequest: ReserveRequest = {
        event_id: 2,
        user_id: 'user456',
      };

      const differentResponse: ReserveResponse = {
        event_id: 2,
        user_id: 'user456',
      };

      mockBookingsService.reserve.mockResolvedValue(differentResponse);

      const result = await controller.reserve(differentRequest);

      expect(bookingsService.reserve).toHaveBeenCalledWith(differentRequest);
      expect(result).toEqual(differentResponse);
    });
  });
});
