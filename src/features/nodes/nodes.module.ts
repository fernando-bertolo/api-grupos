import { Module } from '@nestjs/common';
import { NodeController } from './controllers/node.controller';
import { NodeService } from './services/node.service';
import { NodeRepository } from './repositories/node.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NodeEntity } from './entities/node.entity';
import { GroupModule } from '../grupos/group.module';

@Module({
  imports: [TypeOrmModule.forFeature([NodeEntity]), GroupModule],
  controllers: [NodeController],
  providers: [
    NodeService,
    {
      provide: 'NodeGateway',
      useClass: NodeRepository,
    },
  ],
  exports: [],
})
export class NodesModule {}
