import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { NodeService } from '../services/node.service';
import { NodeDTO } from '../dtos/node.dto';
import { NodeEntity } from '../entities/node.entity';

@Controller('/nodes')
export class NodeController {
  constructor(private readonly nodeService: NodeService) {}

  @Post()
  async createNode(@Body() node: NodeDTO): Promise<void> {
    return await this.nodeService.createNode(node);
  }

  @Get()
  async getNodes(): Promise<NodeEntity[]> {
    return await this.nodeService.getNodes();
  }

  @Get(':id')
  async getNode(@Param('id') id: string): Promise<NodeEntity | null> {
    return await this.nodeService.getNode(id);
  }

  @Put(':id')
  async updateNode(
    @Param('id') id: string,
    @Body() node: NodeDTO,
  ): Promise<void> {
    return await this.nodeService.updateNode(id, node);
  }

  @Delete(':id')
  async deleteNode(@Param('id') id: string): Promise<void> {
    return await this.nodeService.deleteNode(id);
  }
}
