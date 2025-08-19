import { GroupEntity } from 'src/features/grupos/entities/group.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('nodes')
export class NodeEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nome: string;

  @ManyToOne(() => GroupEntity, (group) => group.nodes)
  group: GroupEntity;
}
