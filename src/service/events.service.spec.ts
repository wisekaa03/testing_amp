import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';

import { PrismaService } from '@/prisma.service';
import { EventRequest, EventResponse } from '@/dto';
import { EventsService } from './events.service';

describe('EventsService', () => {
  let service: EventsService;

  const mockPrismaService = {
    events: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EventsService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<EventsService>(EventsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getEvents', () => {
    it('should return all events', async () => {
      const mockEvents: EventResponse[] = [
        { id: 1, name: 'Event 1', total_seats: 100 },
        { id: 2, name: 'Event 2', total_seats: 50 },
      ];

      mockPrismaService.events.findMany.mockResolvedValue(mockEvents);

      const result = await service.getEvents();

      expect(mockPrismaService.events.findMany).toHaveBeenCalledWith();
      expect(result).toEqual(mockEvents);
    });

    it('should return empty array when no events exist', async () => {
      mockPrismaService.events.findMany.mockResolvedValue([]);

      const result = await service.getEvents();

      expect(mockPrismaService.events.findMany).toHaveBeenCalledWith();
      expect(result).toEqual([]);
    });
  });

  describe('getEvent', () => {
    it('should return event by id', async () => {
      const mockEvent: EventResponse = {
        id: 1,
        name: 'Test Event',
        total_seats: 100,
      };

      mockPrismaService.events.findUnique.mockResolvedValue(mockEvent);

      const result = await service.getEvent(1);

      expect(mockPrismaService.events.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
      });
      expect(result).toEqual(mockEvent);
    });

    it('should throw NotFoundException when event not found', async () => {
      mockPrismaService.events.findUnique.mockResolvedValue(null);

      await expect(service.getEvent(999)).rejects.toThrow(new NotFoundException('Мероприятие не найдено'));

      expect(mockPrismaService.events.findUnique).toHaveBeenCalledWith({
        where: { id: 999 },
      });
    });
  });

  describe('createEvent', () => {
    it('should create and return new event', async () => {
      const eventRequest: EventRequest = {
        name: 'New Event',
        total_seats: 200,
      };

      const mockCreatedEvent: EventResponse = {
        id: 1,
        name: 'New Event',
        total_seats: 200,
      };

      mockPrismaService.events.create.mockResolvedValue(mockCreatedEvent);

      const result = await service.createEvent(eventRequest);

      expect(mockPrismaService.events.create).toHaveBeenCalledWith({
        data: eventRequest,
      });
      expect(result).toEqual(mockCreatedEvent);
    });

    it('should handle creation with different event data', async () => {
      const eventRequest: EventRequest = {
        name: 'Concert',
        total_seats: 500,
      };

      const mockCreatedEvent: EventResponse = {
        id: 2,
        name: 'Concert',
        total_seats: 500,
      };

      mockPrismaService.events.create.mockResolvedValue(mockCreatedEvent);

      const result = await service.createEvent(eventRequest);

      expect(mockPrismaService.events.create).toHaveBeenCalledWith({
        data: eventRequest,
      });
      expect(result).toEqual(mockCreatedEvent);
    });
  });
});
