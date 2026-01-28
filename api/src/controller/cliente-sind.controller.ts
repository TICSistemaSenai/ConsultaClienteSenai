import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { ClienteSindService } from 'src/service/cliente-sind.service';

@Controller('consulta')
export class ClienteSindController {

    constructor(private readonly clienteSindService: ClienteSindService) {}
    @Get('sindicato-cliente/:cnpj')
    @ApiOperation({ summary: 'Buscar informações do cliente pelo CNPJ' })
    findSindCli(@Param('cnpj') cnpj: string) {
        return this.clienteSindService.findSindCli(cnpj);
    }

    @Get('informacao-cliente/:cnpj')
    @ApiOperation({ summary: 'Buscar informações do cliente pelo CNPJ' })
    findInfoCli(@Param('cnpj') cnpj: string) {
        return this.clienteSindService.findInfoCli(cnpj);
    }
}
