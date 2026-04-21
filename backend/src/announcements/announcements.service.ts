import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Announcement } from './entities/announcement.entity';
import { FindOptionsWhere, Repository } from 'typeorm';

@Injectable()
export class AnnouncementsService {
  constructor(
    @InjectRepository(Announcement)
    private readonly announcementRepository: Repository<Announcement>,
  ) {}

  async findAll(): Promise<Announcement[]> {
    return this.announcementRepository.find({
      order: {
        pinned: 'DESC',
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: string): Promise<Announcement> {
    const where: FindOptionsWhere<Announcement> = { id };
    const announcement = await this.announcementRepository.findOne({ where });

    if (!announcement) {
      throw new NotFoundException(`Announcement with id: ${id} not found`);
    }
    return announcement;
  }

  async create(dto: CreateAnnouncementDto): Promise<Announcement> {
    const announcement = this.announcementRepository.create({
      title: dto.title,
      body: dto.body,
      author: dto.author,
      pinned: dto.pinned ?? false,
    });
    return this.announcementRepository.save(announcement);
  }

  async update(id: string, dto: UpdateAnnouncementDto): Promise<Announcement> {
    const announcement = await this.findOne(id);

    if (dto.title !== undefined) announcement.title = dto.title;
    if (dto.body !== undefined) announcement.body = dto.body;
    if (dto.author !== undefined) announcement.author = dto.author;
    if (dto.pinned !== undefined) announcement.pinned = dto.pinned;

    return this.announcementRepository.save(announcement);
  }

  async remove(id: string): Promise<{ message: string }> {
    await this.findOne(id);

    await this.announcementRepository.delete(id);

    return { message: `Announcement ID: ${id} was deleted successfully` };
  }
}
