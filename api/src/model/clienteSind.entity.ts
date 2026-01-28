import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity({ name: 'clientescrm', schema: 'dbo' })
export class ClienteSind {

    @PrimaryColumn({ name: 'CNJP' })
    cnpj: string;

    @Column({ name: 'ASSOCIADO' })
    empresaSindicalizada: string;

    @Column({ name: 'COD_PORT' })
    segmento: string;

    @Column({ name: 'SINDICATO ASSOCIADO' })
    nomeSindicato: string;

}
