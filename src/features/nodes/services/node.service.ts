import { Inject, Injectable } from '@nestjs/common';
import { NodeGateway } from '../gateways/node.gateway';
import { NodeDTO } from '../dtos/node.dto';
import { NodeEntity } from '../entities/node.entity';
import { GroupGateway } from 'src/features/grupos/gateways/group.gateway';
import { NodeNotFoundException } from '../exceptions/node-not-found.exception';
import { GroupNotFoundException } from 'src/features/grupos/exceptions/group-not-found.exception';

@Injectable()
export class NodeService {
  constructor(
    @Inject('NodeGateway')
    private readonly nodeGateway: NodeGateway,
    @Inject('GroupGateway')
    private readonly groupGateway: GroupGateway,
  ) {}

  async createNode(node: NodeDTO): Promise<void> {
    const group = await this.groupGateway.findById(node.groupId);
    if (!group) {
      throw new GroupNotFoundException();
    }
    await this.nodeGateway.create(node);
  }

  async getNodes(): Promise<NodeEntity[]> {
    return await this.nodeGateway.findAll();
  }

  async getNode(id: string): Promise<NodeEntity | null> {
    return await this.nodeGateway.findById(id);
  }

  async updateNode(id: string, node: NodeDTO): Promise<void> {
    const nodeToUpdate = await this.getNode(id);

    if (!nodeToUpdate) {
      throw new NodeNotFoundException();
    }

    await this.nodeGateway.update(id, node);
  }
  async deleteNode(id: string): Promise<void> {
    const node = await this.getNode(id);
    if (!node) {
      throw new NodeNotFoundException();
    }

    await this.nodeGateway.delete(id);
  }
}
