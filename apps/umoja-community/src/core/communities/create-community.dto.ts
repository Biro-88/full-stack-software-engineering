import type { CommunityType } from './community.interface';

export class CreateCommunityDto {
  name: string;
  description: string;
  type: CommunityType;
}
