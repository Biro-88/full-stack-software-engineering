import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Community } from './community.interface';
import { CreateCommunityDto } from './create-community.dto';

@Injectable()
export class CommunitiesService {
  // In-memory storage: wiped on every restart (replaced by MongoDB next week).
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) return this.communities;
    const term = search.toLowerCase();
    return this.communities.filter((c) => c.name.toLowerCase().includes(term));
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id ${id} not found`);
    }
    return community;
  }

  create(dto: CreateCommunityDto): Community {
    if (!dto?.name?.trim() || !dto?.description?.trim()) {
      throw new BadRequestException('name and description are required');
    }
    if (dto.type !== 'public' && dto.type !== 'private') {
      throw new BadRequestException("type must be 'public' or 'private'");
    }
    const community: Community = {
      id: randomUUID(),
      name: dto.name.trim(),
      description: dto.description.trim(),
      type: dto.type,
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}
