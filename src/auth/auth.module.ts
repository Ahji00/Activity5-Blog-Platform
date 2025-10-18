// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (
        configService: ConfigService,
      ): Promise<JwtModuleOptions> => {
        // ensure expiresIn is a number (seconds)
        const expiresInRaw = configService.get<string>('JWT_EXPIRES_IN') || '3600';
        // parse possible values like '3600' or '3600s' -> extract numeric part
        const numeric = parseInt(expiresInRaw.replace(/\D/g, ''), 10) || 3600;
        return {
          secret: configService.get<string>('JWT_SECRET') || 'default_jwt_secret',
          signOptions: {
            expiresIn: numeric, // number of seconds
          },
        };
      },
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
