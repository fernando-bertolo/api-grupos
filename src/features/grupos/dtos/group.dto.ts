import { IsString } from 'class-validator';

export class GroupDTO {
  @IsString()
  name: string;
}
