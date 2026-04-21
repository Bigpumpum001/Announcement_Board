import { Test, TestingModule } from '@nestjs/testing';
import { AnnouncementsService } from './announcements.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Announcement } from './entities/announcement.entity';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';

type MockRepo = jest.Mocked<
  Pick<
    Repository<Announcement>,
    'find' | 'findOne' | 'create' | 'save' | 'delete'
  >
>;

const createMockRepo = (): MockRepo => ({
  find: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  delete: jest.fn(),
});

describe('AnnouncementsService', () => {
  let service: AnnouncementsService;
  let repo: MockRepo;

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
      providers: [
        AnnouncementsService,
        {
          provide: getRepositoryToken(Announcement),
          useValue: createMockRepo(),
        },
      ],
    }).compile();

    service = module.get<AnnouncementsService>(AnnouncementsService);
    repo = module.get(getRepositoryToken(Announcement));
  });

  describe('findAll', () => {
    it('should return announcements ordered pinned first', async () => {
      const mockList = [
        mockPinnedAnnouncement,
        mockAnnouncement,
      ] as Announcement[];
      repo.find.mockResolvedValue(mockList);

      const result = await service.findAll();

      expect(result).toEqual(mockList);
      expect(repo.find).toHaveBeenCalledWith({
        order: {
          pinned: 'DESC',
          createdAt: 'DESC',
        },
      });
    });
  });

  describe('findOne', () => {
    it('should return announcement when found', async () => {
      repo.findOne.mockResolvedValue(mockAnnouncement);

      const result = await service.findOne('uuid-1');

      expect(result).toEqual(mockAnnouncement);
      expect(repo.findOne).toHaveBeenCalledWith({
        where: { id: 'uuid-1' },
      });
    });

    it('should throw NotFoundException when not found', async () => {
      repo.findOne.mockResolvedValue(null);

      await expect(service.findOne('bad-id')).rejects.toThrow(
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
      repo.create.mockReturnValue(mockAnnouncement);
      repo.save.mockResolvedValue(mockAnnouncement);

      const result = await service.create(dto);

      expect(repo.create).toHaveBeenCalledWith({
        title: dto.title,
        body: dto.body,
        author: dto.author,
        pinned: false,
      });

      expect(result).toEqual(mockAnnouncement);
    });
  });

  describe('update', () => {
    it('should update and return announcement', async () => {
      const dto: UpdateAnnouncementDto = {
        title: 'New title',
      };

      const updated: Announcement = { ...mockAnnouncement, title: 'New title' };

      repo.findOne.mockResolvedValue(mockAnnouncement);
      repo.save.mockResolvedValue(updated);

      const result = await service.update('uuid-1', dto);

      expect(result.title).toBe('New title');
      expect(repo.save).toHaveBeenCalled();
    });

    it('should throw NotFoundException when not found', async () => {
      repo.findOne.mockResolvedValue(null);

      await expect(
        service.update('bad-id', {} as UpdateAnnouncementDto),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('delete', () => {
    it('should delete and return message', async () => {
      service.findOne = jest.fn().mockResolvedValue(mockAnnouncement);

      repo.delete.mockResolvedValue({ affected: 1, raw: [] });

      const result = await service.remove('uuid-1');

      expect(repo.delete).toHaveBeenCalledWith('uuid-1');
      expect(result).toEqual({
        message: 'Announcement ID: uuid-1 was deleted successfully',
      });
    });

    it('throw NotFoundException when id not found', async () => {
      jest.spyOn(service, 'findOne').mockRejectedValue(new NotFoundException());

      await expect(service.remove('bad-id')).rejects.toThrow(NotFoundException);
    });
  });
});
