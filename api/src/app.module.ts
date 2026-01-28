import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClienteModule } from './module/cliente.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClienteSindModule } from './module/cliente-sind.module';

@Module({
  imports: [ 
     ConfigModule.forRoot({
      isGlobal: true,
    }),
  TypeOrmModule.forRootAsync({
      name: 'sqlserverConnection',
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mssql',
        host: config.get('SQLSERVER_HOST'),
        username: config.get('SQLSERVER_USER'),
        password: config.get('SQLSERVER_PASS'),
        synchronize: config.get('SQLSERVER_SYNC') === 'true',
        autoLoadEntities: true,
        options: { encrypt: false },
      }),
    }),
  TypeOrmModule.forRootAsync({
      name: 'sqlserverConnection2',
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mssql',
        host: config.get('DB_HOST'),
        username: config.get('DB_USER'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        port:49870,
        synchronize: config.get('SQLSERVER_SYNC') === 'true',
        autoLoadEntities: true,
        options: { encrypt: false },
      }),
    }),
    ClienteModule,ClienteSindModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
