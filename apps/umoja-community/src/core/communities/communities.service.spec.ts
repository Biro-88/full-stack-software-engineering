import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommunitiesService],
    }).compile();

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });

  it('creates a community with id and createdAt', () => {
    const c = service.create({ name: 'A', description: 'B', type: 'public' });
    expect(c.id).toBeDefined();
    expect(c.createdAt).toBeInstanceOf(Date);
  });

  it('rejects invalid input', () => {
    expect(() => service.create({ name: '', description: 'B', type: 'public' })).toThrow(BadRequestException);
    expect(() => service.create({ name: 'A', description: 'B', type: 'x' as never })).toThrow(BadRequestException);
  });

  it('search is case-insensitive and returns [] when nothing matches', () => {
    service.create({ name: 'Nairobi Coders', description: 'B', type: 'public' });
    expect(service.findAll('NAIROBI')).toHaveLength(1);
    expect(service.findAll('zzz')).toEqual([]);
  });

  it('findOne throws NotFoundException when missing', () => {
    expect(() => service.findOne('nope')).toThrow(NotFoundException);
  });
});
