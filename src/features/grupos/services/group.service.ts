import { Inject, Injectable } from '@nestjs/common';
import { GroupGateway } from '../gateways/group.gateway';
import { GroupDTO } from '../dtos/group.dto';
import { GroupEntity } from '../entities/group.entity';
import { GroupNotFoundException } from '../exceptions/group-not-found.exception';

@Injectable()
export class GroupService {
  constructor(
    @Inject('GroupGateway')
    private readonly groupGateway: GroupGateway,
  ) {}

  async createGroup(group: GroupDTO): Promise<void> {
    await this.groupGateway.create(group);
  }

  async getGroups(): Promise<GroupEntity[]> {
    return await this.groupGateway.findAll();
  }

  async getGroup(id: string): Promise<GroupEntity | null> {
    const group = await this.groupGateway.findById(id);
    if (!group) {
      throw new GroupNotFoundException();
    }
    return group;
  }

  async updateGroup(id: string, group: GroupDTO): Promise<void> {
    const groupToUpdate = await this.getGroup(id);

    if (!groupToUpdate) {
      throw new GroupNotFoundException();
    }

    await this.groupGateway.update(id, group);
  }
  async deleteGroup(id: string): Promise<void> {
    const groupToDelete = await this.getGroup(id);

    if (!groupToDelete) {
      throw new GroupNotFoundException();
    }

    await this.groupGateway.delete(id);
  }
}
