import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AnnouncementsService } from './announcements.service';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';
import {
  ApiBody,
  ApiNotFoundResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Announcement } from './entities/announcement.entity';

@ApiTags('announcements')
@Controller('announcements')
export class AnnouncementsController {
  constructor(private readonly announcementsService: AnnouncementsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all announcements - pinned first' })
  @ApiResponse({ status: 200, type: [Announcement] })
  async findAll(): Promise<Announcement[]> {
    return this.announcementsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one annoucement by ID' })
  @ApiResponse({
    status: 200,
    description: 'Return announcement by ID',
    type: Announcement,
  })
  @ApiResponse({
    status: 404,
    description: 'Announcement with id: x not found',
  })
  async findOne(@Param('id') id: string): Promise<Announcement> {
    return this.announcementsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new annoucement' })
  @ApiBody({ type: CreateAnnouncementDto })
  @ApiResponse({ status: 201, type: Announcement })
  @ApiResponse({ status: 400, description: 'Validation failed' })
  async create(@Body() dto: CreateAnnouncementDto): Promise<Announcement> {
    return this.announcementsService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update announcement' })
  @ApiBody({ type: UpdateAnnouncementDto })
  @ApiResponse({ status: 200, type: Announcement })
  @ApiNotFoundResponse({ description: 'Announcement not found' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateAnnouncementDto,
  ): Promise<Announcement> {
    return this.announcementsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete an announcement' })
  @ApiResponse({
    status: 200,
    description: 'Announcement deleted successfully',
  })
  @ApiNotFoundResponse({ description: 'Announcement not found' })
  async remove(@Param('id') id: string): Promise<{ message: string }> {
    return this.announcementsService.remove(id);
  }
}
