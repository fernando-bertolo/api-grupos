import { NodeEntity } from 'src/features/nodes/entities/node.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('groups')
export class GroupEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nome: string;

  @OneToMany(() => NodeEntity, (node) => node.group, { onDelete: 'CASCADE' })
  nodes: NodeEntity[];
}
