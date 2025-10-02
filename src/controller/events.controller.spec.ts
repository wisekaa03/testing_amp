import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';

import { EventsController } from './events.controller';
import { EventsService } from '@/service/events.service';
import { EventRequest, EventResponse } from '@/dto';

describe('EventsController', () => {
  let controller: EventsController;
  let eventsService: EventsService;

  const mockEventsService = {
    getEvents: jest.fn(),
    getEvent: jest.fn(),
    createEvent: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EventsController],
      providers: [
        {
          provide: EventsService,
          useValue: mockEventsService,
        },
      ],
    }).compile();

    controller = module.get<EventsController>(EventsController);
    eventsService = module.get<EventsService>(EventsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getEvents', () => {
    it('should return all events', async () => {
      const mockEvents: EventResponse[] = [
        { id: 1, name: 'Event 1', total_seats: 100 },
        { id: 2, name: 'Event 2', total_seats: 50 },
      ];

      mockEventsService.getEvents.mockResolvedValue(mockEvents);

      const result = await controller.getEvents();

      expect(eventsService.getEvents).toHaveBeenCalledWith();
      expect(eventsService.getEvents).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockEvents);
    });

    it('should return empty array when no events exist', async () => {
      mockEventsService.getEvents.mockResolvedValue([]);

      const result = await controller.getEvents();

      expect(eventsService.getEvents).toHaveBeenCalledWith();
      expect(result).toEqual([]);
    });
  });

  describe('getEvent', () => {
    it('should return event by id when event exists', async () => {
      const mockEvent: EventResponse = {
        id: 1,
        name: 'Test Event',
        total_seats: 100,
      };

      mockEventsService.getEvent.mockResolvedValue(mockEvent);

      const result = await controller.getEvent(1);

      expect(eventsService.getEvent).toHaveBeenCalledWith(1);
      expect(eventsService.getEvent).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockEvent);
    });

    it('should throw NotFoundException when event not found', async () => {
      const notFoundError = new NotFoundException('Мероприятие не найдено');
      mockEventsService.getEvent.mockRejectedValue(notFoundError);

      await expect(controller.getEvent(999)).rejects.toThrow(notFoundError);

      expect(eventsService.getEvent).toHaveBeenCalledWith(999);
      expect(eventsService.getEvent).toHaveBeenCalledTimes(1);
    });

    it('should handle different event ids', async () => {
      const mockEvent: EventResponse = {
        id: 5,
        name: 'Another Event',
        total_seats: 200,
      };

      mockEventsService.getEvent.mockResolvedValue(mockEvent);

      const result = await controller.getEvent(5);

      expect(eventsService.getEvent).toHaveBeenCalledWith(5);
      expect(result).toEqual(mockEvent);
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

      mockEventsService.createEvent.mockResolvedValue(mockCreatedEvent);

      const result = await controller.createEvent(eventRequest);

      expect(eventsService.createEvent).toHaveBeenCalledWith(eventRequest);
      expect(eventsService.createEvent).toHaveBeenCalledTimes(1);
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

      mockEventsService.createEvent.mockResolvedValue(mockCreatedEvent);

      const result = await controller.createEvent(eventRequest);

      expect(eventsService.createEvent).toHaveBeenCalledWith(eventRequest);
      expect(result).toEqual(mockCreatedEvent);
    });
  });
});
