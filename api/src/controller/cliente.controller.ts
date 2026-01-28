import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { ClienteService } from 'src/service/cliente.service';

@Controller('consulta')
export class ClienteController {

    constructor(private readonly clienteService: ClienteService) { }

    @Get('status-completo/:cnpj')
    @ApiOperation({ summary: 'Buscar informações financeiras do cliente pelo CNPJ' })
    async getStatusCompleto(@Param('cnpj') cnpj: string) {
        try {
            // Executa todas as consultas em paralelo
            const [sesi, fiepe, iel, ciepe, senai] = await Promise.allSettled([
                this.clienteService.findOneSesi(cnpj),
                this.clienteService.findOneFiepe(cnpj),
                this.clienteService.findOneIel(cnpj),
                this.clienteService.findOneCiepe(cnpj),
                this.clienteService.findOneSenai(cnpj),
            ]);

            return {
                sesi: {
                    statusInadimplencia: sesi.status === 'fulfilled'
                        ? sesi.value?.statusInadimplencia
                        : null,
                    valor: sesi.status === 'fulfilled' ? sesi.value.valor : null
                },
                fiepe: {
                    statusInadimplencia: fiepe.status === 'fulfilled'
                        ? fiepe.value?.[0]?.statusInadimplencia
                        : null,
                    valor: fiepe.status === 'fulfilled' ? fiepe.value?.[0]?.valor : null
                },
                iel: {
                    statusInadimplencia: iel.status === 'fulfilled'
                        ? iel.value?.[0]?.statusInadimplencia
                        : null,
                    valor: iel.status === 'fulfilled' ? iel.value?.[0]?.valor : null
                },
                ciepe: {
                    statusInadimplencia: ciepe.status === 'fulfilled'
                        ? ciepe.value?.statusInadimplencia
                        : null,
                    associado: ciepe.status === 'fulfilled',
                    valor: ciepe.status === 'fulfilled' ? ciepe.value.valor : null
                },
                senai: {
                    statusInadimplencia: senai.status === 'fulfilled'
                        ? senai.value?.statusInadimplencia
                        : null,
                        valor: senai.status === 'fulfilled' ? senai.value.valor : null
                },
            };
        } catch (error) {
            throw new Error('Erro ao buscar status do cliente');
        }
    }
}
