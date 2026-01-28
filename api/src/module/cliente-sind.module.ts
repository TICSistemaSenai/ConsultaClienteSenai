import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClienteSind } from 'src/model/clienteSind.entity';
import { ClienteSindService } from 'src/service/cliente-sind.service';
import { ClienteSindController } from 'src/controller/cliente-sind.controller';

@Module({
    imports: [
    TypeOrmModule.forFeature([ClienteSind],'sqlserverConnection2'),
],
    controllers: [ClienteSindController],
    providers: [ClienteSindService],
})
export class ClienteSindModule { }
