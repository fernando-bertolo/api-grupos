import { IsString } from 'class-validator';

export class NodeDTO {
  @IsString()
  name: string;

  @IsString({ message: 'É necessário vincular o node ao grupo' })
  groupId: string;
}
