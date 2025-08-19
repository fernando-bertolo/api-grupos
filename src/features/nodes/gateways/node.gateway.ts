import { NodeDTO } from '../dtos/node.dto';
import { NodeEntity } from '../entities/node.entity';

export interface NodeGateway {
  create(node: NodeDTO): Promise<NodeEntity>;
  findAll(): Promise<NodeEntity[]>;
  findById(id: string): Promise<NodeEntity | null>;
  update(id: string, node: NodeDTO): Promise<NodeEntity>;
  delete(id: string): Promise<void>;
}
