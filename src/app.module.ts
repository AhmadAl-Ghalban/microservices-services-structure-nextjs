import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersController } from './app/users/users.controller';
import { UsersModule } from './app/users/users.module';
import { AuthModule } from './app/auth/auth.module';

@Module({
  imports: [UsersModule,AuthModule],
  controllers: [AppController, UsersController],
  providers: [AppService],
})
export class AppModule {}
