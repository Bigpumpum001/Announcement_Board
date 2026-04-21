import { ApiProperty } from '@nestjs/swagger';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('announcements')
export class Announcement {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty({ example: 'uuid-1' })
  id!: string;

  @ApiProperty({ example: 'System Maintenance' })
  @Column({ type: 'varchar', length: 255 })
  title!: string;

  @ApiProperty({ example: 'Server will be down on Friday 10PM' })
  @Column({ type: 'text' })
  body!: string;

  @ApiProperty({ example: 'John Doe' })
  @Column({ type: 'varchar', length: 100 })
  author!: string;

  @ApiProperty({ example: false })
  @Column({ type: 'boolean', default: false })
  pinned!: boolean;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  @CreateDateColumn({ name: 'created_at', type: 'timestamp with time zone' })
  createdAt!: Date;
}
