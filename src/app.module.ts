import { Module } from '@nestjs/common';
import { NodesModule } from './features/nodes/nodes.module';
import { GroupModule } from './features/grupos/group.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    NodesModule,
    GroupModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'groupdb',
      entities: [__dirname + '/**/*.entity.{ts,js}'],
      synchronize: true,
      // migrations: [__dirname + '/migrations/*{.ts,.js}'],
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
