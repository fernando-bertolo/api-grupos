import { GroupDTO } from '../dtos/group.dto';
import { GroupEntity } from '../entities/group.entity';

export interface GroupGateway {
  create(group: GroupDTO): Promise<GroupEntity>;
  findAll(): Promise<GroupEntity[]>;
  findById(id: string): Promise<GroupEntity | null>;
  update(id: string, group: GroupDTO): Promise<GroupEntity>;
  delete(id: string): Promise<void>;
}
