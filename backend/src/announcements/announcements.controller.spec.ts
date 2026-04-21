import { Test, TestingModule } from '@nestjs/testing';
import { AnnouncementsController } from './announcements.controller';
import { AnnouncementsService } from './announcements.service';
import { Announcement } from './entities/announcement.entity';
import { NotFoundException } from '@nestjs/common';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';

type MockService = jest.Mocked<
  Pick<
    AnnouncementsService,
    'findAll' | 'findOne' | 'create' | 'update' | 'remove'
  >
>;

const createMockService = (): MockService => ({
  findAll: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
});

describe('AnnouncementsController', () => {
  let controller: AnnouncementsController;
  let service: MockService;

  const mockAnnouncement: Announcement = {
    id: 'uuid-1',
    title: 'Test title',
    body: 'Test body',
    author: 'John Doe',
    pinned: false,
    createdAt: new Date('2024-01-01'),
  };

  const mockPinnedAnnouncement: Announcement = {
    ...mockAnnouncement,
    id: 'uuid-2',
    pinned: true,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AnnouncementsController],
      providers: [
        { provide: AnnouncementsService, useValue: createMockService() },
      ],
    }).compile();

    controller = module.get<AnnouncementsController>(AnnouncementsController);
    service = module.get(AnnouncementsService);
  });

  describe('findAll', () => {
    it('should return all announcements', async () => {
      const data = [mockPinnedAnnouncement, mockAnnouncement] as Announcement[];
      service.findAll.mockResolvedValue(data);

      const result = await controller.findAll();

      expect(service.findAll).toHaveBeenCalled();
      expect(result).toEqual(data);
    });
  });

  describe('findOne', () => {
    it('should return announcement when found', async () => {
      service.findOne.mockResolvedValue(mockAnnouncement);

      const result = await controller.findOne('uuid-1');

      expect(service.findOne).toHaveBeenCalledWith('uuid-1');
      expect(result).toEqual(mockAnnouncement);
    });

    it('should throw NotFoundException when not found', async () => {
      service.findOne.mockRejectedValue(new NotFoundException());

      await expect(controller.findOne('bad-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('create', () => {
    it('should create and return announcement', async () => {
      const dto: CreateAnnouncementDto = {
        title: 'Test title',
        body: 'Test body',
        author: 'John Doe',
        pinned: false,
      };

      service.create.mockResolvedValue(mockAnnouncement);

      const result = await controller.create(dto);

      expect(service.create).toHaveBeenCalledWith(dto);

      expect(result).toEqual(mockAnnouncement);
    });
  });

  describe('update', () => {
    it('should update and return announcement', async () => {
      const dto: UpdateAnnouncementDto = {
        title: 'New title',
      };

      const updated: Announcement = { ...mockAnnouncement, title: 'New title' };

      service.update.mockResolvedValue(updated);

      const result = await controller.update('uuid-1', dto);

      expect(service.update).toHaveBeenCalledWith('uuid-1', dto);
      expect(result).toEqual(updated);
    });

    it('should throw NotFoundException', async () => {
      const dto: UpdateAnnouncementDto = {
        title: 'Updated',
      };

      service.update.mockRejectedValue(new NotFoundException());

      await expect(controller.update('bad-id', dto)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('delete', () => {
    it('should delete and return message', async () => {
      const response = { message: 'Announcement deleted successfully' };

      service.remove.mockResolvedValue(response);

      const result = await controller.remove('uuid-1');

      expect(service.remove).toHaveBeenCalledWith('uuid-1');
      expect(result).toEqual(response);
    });

    it('throw NotFoundException when id not found', async () => {
      service.remove.mockRejectedValue(new NotFoundException());

      await expect(controller.remove('bad-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
