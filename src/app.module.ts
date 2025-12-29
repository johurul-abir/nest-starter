import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CampaignModule } from './campaign/campaign.module';
import { AuthMiddleware } from './common/middleware/auth.middleware';
import { EmailLogModule } from './email-log/email-log.module';
import { PrismaModule } from './prisma/prisma.module';
import { SmtpConfigModule } from './smtp-config/smtp-config.module';
import { TagModule } from './tag/tag.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    SmtpConfigModule,
    TagModule,
    CampaignModule,
    EmailLogModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // This applies the auth check to all routes except 'auth/login'
    consumer
      .apply(AuthMiddleware)
      .exclude('auth/login', 'auth/register', 'auth/reset-password')
      .forRoutes('*');
  }
}
