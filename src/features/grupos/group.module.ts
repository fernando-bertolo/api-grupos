import { Module } from '@nestjs/common';
import { GroupService } from './services/group.service';
import { GroupRepository } from './repositories/group.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GroupEntity } from './entities/group.entity';
import { GroupController } from './controllers/group.controller';

@Module({
  imports: [TypeOrmModule.forFeature([GroupEntity])],
  controllers: [GroupController],
  providers: [
    GroupService,
    {
      provide: 'GroupGateway',
      useClass: GroupRepository,
    },
  ],
  exports: ['GroupGateway'],
})
export class GroupModule {}
