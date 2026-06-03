import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: '.env',
    }),
    // Feature modules são adicionados nas fases subsequentes:
    // AuthModule, UsersModule, ProductsModule, MatchesModule,
    // ConversationsModule, ProjectsModule, GreenPointsModule,
    // RewardsModule, NotificationsModule, ImagesModule, AdminModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
