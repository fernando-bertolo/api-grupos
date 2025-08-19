import { InjectRepository } from '@nestjs/typeorm';
import { GroupGateway } from '../gateways/group.gateway';
import { GroupEntity } from '../entities/group.entity';
import { Repository } from 'typeorm';
import { GroupDTO } from '../dtos/group.dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class GroupRepository implements GroupGateway {
  constructor(
    @InjectRepository(GroupEntity)
    private readonly groupRepository: Repository<GroupEntity>,
  ) {}

  async create(group: GroupDTO): Promise<GroupEntity> {
    const entity = this.groupRepository.create({
      nome: group.name,
    });

    return await this.groupRepository.save(entity);
  }

  async findAll(): Promise<GroupEntity[]> {
    return await this.groupRepository.find({
      relations: ['nodes'],
    });
  }

  async findById(id: string): Promise<GroupEntity | null> {
    return await this.groupRepository.findOne({
      where: { id: id },
      relations: ['nodes'],
    });
  }

  async update(id: string, group: GroupDTO): Promise<GroupEntity> {
    const entity = this.groupRepository.create({
      id,
      nome: group.name,
    });

    return await this.groupRepository.save(entity);
  }

  async delete(id: string): Promise<void> {
    await this.groupRepository.delete(id);
  }
}
