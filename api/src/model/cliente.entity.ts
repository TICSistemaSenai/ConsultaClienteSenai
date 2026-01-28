import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity({ name: 'situacaoinadimplencia', schema: 'dbo', database: 'SAPIENS' })
export class ClienteSesi {

  @Column({ name: 'NomeCliente' })
  nomeCliente: string;

  @PrimaryColumn({ name: 'CPF_CNPJ' })
  cnpj: string;

  @Column({ name: 'NomeFilial' })
  nomeFilial: string;

  @Column({ name: 'StatusInadimplencia' })
  statusInadimplencia: string;

  @Column({ name: 'TotalValorEmAberto' })
  valor: string;
}

@Entity({ name: 'situacaoinadimplenciafiepeiel', schema: 'dbo', database: 'SAPIENS_FIEPE' })
export class ClienteFiepeIel {

  @Column({ name: 'NomeCliente' })
  nomeCliente: string;

  @PrimaryColumn({ name: 'CPF_CNPJ' })
  cnpj: string;

  @Column({ name: 'NomeFilial' })
  nomeFilial: string;

  @Column({ name: 'StatusInadimplencia' })
  statusInadimplencia: string;

  @Column({ name: 'TotalValorEmAberto' })
  valor: string;
}

@Entity({ name: 'situacaoinadimplenciaciepe', schema: 'dbo', database: 'SAPIENS_SINDI' })
export class ClienteCiepe {

  @Column({ name: 'NomeCliente' })
  nomeCliente: string;

  @PrimaryColumn({ name: 'CPF_CNPJ' })
  cnpj: string;

  @Column({ name: 'NomeFilial' })
  nomeFilial: string;

  @Column({ name: 'StatusInadimplencia' })
  statusInadimplencia: string;

  @Column({ name: 'TotalValorEmAberto' })
  valor: string;
}

@Entity({ name: 'situacaoinadimplenciasenai', schema: 'dbo', database: 'TOTVS_RM_SENAI_v2302' })
export class ClienteSenai {

  @Column({ name: 'NomeCliente' })
  nomeCliente: string;

  @PrimaryColumn({ name: 'CPF_CNPJ' })
  cnpj: string;

  @Column({ name: 'PessoaFisOuJur' })
  tipoPessoa: string;

  @Column({ name: 'StatusInadimplencia' })
  statusInadimplencia: string;

  @Column({ name: 'TotalValorEmAberto' })
  valor: string;
}