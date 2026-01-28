import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClienteCiepe, ClienteFiepeIel, ClienteSenai, ClienteSesi } from '../model/cliente.entity';
import { ClienteController } from '../controller/cliente.controller';
import { ClienteService } from '../service/cliente.service';

@Module({
    imports: [
    TypeOrmModule.forFeature([ClienteSesi],'sqlserverConnection'),
    TypeOrmModule.forFeature([ClienteFiepeIel],'sqlserverConnection'),
    TypeOrmModule.forFeature([ClienteCiepe],'sqlserverConnection'),
    TypeOrmModule.forFeature([ClienteSenai],'sqlserverConnection')
],
    controllers: [ClienteController],
    providers: [ClienteService],
})
export class ClienteModule { }
