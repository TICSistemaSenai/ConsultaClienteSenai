import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClienteCiepe, ClienteFiepeIel, ClienteSenai, ClienteSesi } from '../model/cliente.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ClienteService {
    constructor(
        @InjectRepository(ClienteSesi, 'sqlserverConnection') private ClienteRepoSesi: Repository<ClienteSesi>,
        @InjectRepository(ClienteFiepeIel, 'sqlserverConnection') private ClienteRepoFiepeIel: Repository<ClienteFiepeIel>,
        @InjectRepository(ClienteCiepe, 'sqlserverConnection') private ClienteRepoCiepe: Repository<ClienteCiepe>,
        @InjectRepository(ClienteSenai, 'sqlserverConnection') private ClienteRepoSenai: Repository<ClienteSenai>,
    ) { }

    async findOneSesi(cnpj: string) {
        const cliente = await this.ClienteRepoSesi.findOne({ where: { cnpj } });

        if (!cliente) {
            throw new NotFoundException(`Cliente com CNPJ ${cnpj} não encontrado`);
        }

        return cliente;
    }

    async findOneFiepe(cnpj: string) {
        let nomeFilial = "FIEPE"
        const cliente = await this.ClienteRepoFiepeIel.find({
            where: { cnpj, nomeFilial }
        });

        if (cliente.length == 0) {
            throw new NotFoundException(`Cliente com CNPJ ${cnpj} não encontrado`);
        }

        return cliente;
    }

    async findOneIel(cnpj: string) {
        let nomeFilial = "IEL"
        const cliente = await this.ClienteRepoFiepeIel.find({
            where: { cnpj, nomeFilial }
        });

        if (cliente.length == 0) {
            throw new NotFoundException(`Cliente com CNPJ ${cnpj} não encontrado`);
        }

        return cliente;
    }

    async findOneCiepe(cnpj: string) {
        const cliente = await this.ClienteRepoCiepe.findOne({ where: { cnpj } });

        if (!cliente) {
            throw new NotFoundException(`Cliente com CNPJ ${cnpj} não encontrado`);
        }

        return cliente;
    }

    async findOneSenai(cnpj: string) {
        let tipoPessoa = "J"
        const cliente = await this.ClienteRepoSenai.findOne({ where: { cnpj, tipoPessoa } });

        if (!cliente) {
            throw new NotFoundException(`Cliente com CNPJ ${cnpj} não encontrado`);
        }

        return cliente;
    }
}
