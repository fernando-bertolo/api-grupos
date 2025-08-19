import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NodeEntity } from '../entities/node.entity';
import { NodeGateway } from '../gateways/node.gateway';
import { NodeDTO } from '../dtos/node.dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class NodeRepository implements NodeGateway {
  constructor(
    @InjectRepository(NodeEntity)
    private readonly nodeRepository: Repository<NodeEntity>,
  ) {}

  async create(node: NodeDTO): Promise<NodeEntity> {
    const entity = this.nodeRepository.create({
      nome: node.name,
      group: { id: node.groupId },
    });

    return await this.nodeRepository.save(entity);
  }

  async findAll(): Promise<NodeEntity[]> {
    return await this.nodeRepository.find({
      relations: ['group'],
    });
  }
  async findById(id: string): Promise<NodeEntity | null> {
    return await this.nodeRepository.findOne({
      where: { id },
      relations: ['group'],
    });
  }

  async update(id: string, node: NodeDTO): Promise<NodeEntity> {
    const entity = this.nodeRepository.create({
      nome: node.name,
      group: { id: node.groupId },
    });
    return await this.nodeRepository.save(entity);
  }

  async delete(id: string): Promise<void> {
    await this.nodeRepository.delete(id);
  }
}
