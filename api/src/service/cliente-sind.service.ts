import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClienteSind } from 'src/model/clienteSind.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ClienteSindService {
    constructor(
        @InjectRepository(ClienteSind, 'sqlserverConnection2') private ClienteSindRepo: Repository<ClienteSind>
    ) { }

    async findSindCli(cnpj: string) {
        const cliente = await this.ClienteSindRepo.find({ where: { cnpj } });
    
        if (!cliente) {
            throw new NotFoundException(`Cliente com CNPJ ${cnpj} não encontrado`);
        }
    
        return cliente.map(cliente => cliente.nomeSindicato);
    }

    async findInfoCli(cnpj: string) {
        const cliente = await this.ClienteSindRepo.findOne({ where: { cnpj } });
    
        if (!cliente) {
            throw new NotFoundException(`Cliente com CNPJ ${cnpj} não encontrado`);
        }
    
        return cliente;
    }
}
