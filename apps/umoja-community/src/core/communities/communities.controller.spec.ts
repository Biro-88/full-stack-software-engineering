import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [CommunitiesService],
    }).compile();

    controller = module.get<CommunitiesController>(CommunitiesController);
  });

  it('creates and finds a community', () => {
    const created = controller.create({
      name: 'Nairobi Coders',
      description: 'Dev meetup',
      type: 'public',
    });
    expect(controller.findOne(created.id)).toEqual(created);
  });

  it('filters by search', () => {
    controller.create({ name: 'Nairobi Coders', description: 'a', type: 'public' });
    controller.create({ name: 'Kalobeyei Youth', description: 'b', type: 'private' });
    expect(controller.findAll('kalo')).toHaveLength(1);
    expect(controller.findAll()).toHaveLength(2);
  });

  it('throws NotFoundException for a missing id', () => {
    expect(() => controller.findOne('missing')).toThrow(NotFoundException);
  });
});
