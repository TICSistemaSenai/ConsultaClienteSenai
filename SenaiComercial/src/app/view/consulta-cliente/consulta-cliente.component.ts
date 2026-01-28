import { Component, OnInit } from '@angular/core';
import { ConsultaClienteService } from '../../service/consulta-cliente.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CnpjMaskDirective } from '../../shared/cnpj-mask.directive';
import { NgxSpinnerService } from 'ngx-spinner';
import { CommonModule } from '@angular/common';
import { NgxPrintModule } from 'ngx-print';
import { PrintFileComponent } from "../../components/print-file/print-file.component";
import Swal from 'sweetalert2'

@Component({
  selector: 'app-consulta-cliente',
  standalone: true,
  imports: [ReactiveFormsModule, CnpjMaskDirective, CommonModule, NgxPrintModule, PrintFileComponent],
  templateUrl: './consulta-cliente.component.html',
  styleUrl: './consulta-cliente.component.css'
})
export class ConsultaClienteComponent implements OnInit {

  formConsulta: FormGroup = this.formBuild.group({
    cnpj: ['', Validators.required],
    razaoSocial: [''],
    nomeFantasia: [''],
    logradouro: [''],
    cep: [''],
    cidade: [''],
    bairro: [''],
    uf: [''],
    descricaoSituacaoCadastral: [''],
    cnaeFiscal: [''],
    status: [''],
    segmentoCnae: [''],
    porte: [''],
    associadoCiepe: [''],
    sfSesi: [''],
    sfSenai: [''],
    sfIel: [''],
    sfCiepe: [''],
    sfFiepe: ['']
  });

  SindicatoList: any[] = [];

  classeCnae: string = '';
  desconto: string = '';
  resultLabel: string = '';
  resultBody: string = '';
  cnpj: string = '';

  vlSesi: number = 0;
  vlSenai: number = 0;
  vlIel: number = 0;
  vlCiepe: number = 0;
  vlFiepe: number = 0;

  consultaDateTime: Date = new Date();

  IsAssociadoFiepe: boolean = false;
  IsSistemaFiepe: boolean = false;
  IsSindicato: boolean = false;

  constructor(
    private consultaClienteService: ConsultaClienteService,
    private formBuild: FormBuilder,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {

  }

  getSegmentoCnae(): any {
    const cnpjValue = this.formConsulta.get('cnpj')?.value?.replace(/[^\d]/g, '');
    if (!cnpjValue || cnpjValue.length !== 14) {
      return;
    }

    this.spinner.show();
    this.consultaClienteService.consultarSegmento(cnpjValue.toString()).subscribe({
      next: (response: any) => {
        this.formConsulta.get('status')?.setValue(response.empresa_sindicalizada ?
          response.empresa_sindicalizada === '1' ? 'SINDICALIZADA' : 'NÃO SINDICALIZADA' : 'N/A');
        this.formConsulta.get('segmentoCnae')?.setValue(this.validateCategori(response.segmento));
        this.getCnpjValue(cnpjValue.toString());
      },

      error: () => {
        this.spinner.hide();
        Swal.fire({
          title: "Cliente não cadastrado!",
          text: `Não encontramos nenhum registro para este cliente em nossa base de dados. Solicitamos que verifique a possibilidade de realizar o cadastro.`,
          icon: "warning"
        });
        this.clearFields();
      }
    });
  }

  getCnpjValue(cnpj: any): any {
    this.SindicatoList = []
    this.consultaDateTime = new Date();
    this.spinner.show();
    this.consultaClienteService.consultarCliente(cnpj.toString()).subscribe({
      next: (response: any) => {
        this.setInfoCliFormValue(response);
        this.searchStatusClient(cnpj);
      },
      error: (error) => {
        this.getCnpjValueBackup(cnpj);
      }
    }
    );
  }

  getCnpjValueBackup(cnpj: any): any {
    this.SindicatoList = [];
    this.consultaDateTime = new Date();
    this.spinner.show();
    this.consultaClienteService.consultarClienteBackup(cnpj.toString()).subscribe({
      next: (response: any) => {
        this.setInfoCliFormValueBackup(response);
        this.searchStatusClient(cnpj);
      },
      error: () => {

      }
    }
    );
  }

  searchStatusClient(cnpj: any): void {
    this.vlSenai = 0;
    this.vlIel = 0;
    this.vlCiepe = 0;
    this.vlFiepe = 0;
    this.cnpj = this.formConsulta.get('cnpj')?.value;
    this.spinner.show();

    this.consultaClienteService.buscarStatusCliente(cnpj).subscribe({
      next: (response: any) => {
        // SESI
        this.formConsulta.get("sfSesi")?.setValue(
          response.sesi?.statusInadimplencia
            ? response.sesi.statusInadimplencia.toUpperCase()
            : "ADIMPLENTE"
        );
        this.vlSesi = response.sesi?.valor != null && response.sesi.statusInadimplencia == "Inadimplente" ? response.sesi?.valor : 0;

        // FIEPE
        this.formConsulta.get("sfFiepe")?.setValue(
          response.fiepe?.statusInadimplencia
            ? response.fiepe.statusInadimplencia.toUpperCase()
            : "ADIMPLENTE"
        );
        this.vlFiepe = response.fiepe?.valor != null && response.fiepe.statusInadimplencia == "Inadimplente" ? response.fiepe?.valor : 0;
        this.IsAssociadoFiepe = response.fiepe?.valor != null 
        // IEL
        this.formConsulta.get("sfIel")?.setValue(
          response.iel?.statusInadimplencia
            ? response.iel.statusInadimplencia.toUpperCase()
            : "ADIMPLENTE"
        );
        this.vlIel = response.iel?.valor != null && response.iel.statusInadimplencia == "Inadimplente" ? response.iel?.valor : 0;

        // CIEPE
        if (response.ciepe?.associado) {
          this.formConsulta.get("sfCiepe")?.setValue(
            response.ciepe.statusInadimplencia?.toUpperCase() || "ADIMPLENTE"
          );
          this.formConsulta.get("associadoCiepe")?.setValue("SIM");
        } else {
          this.formConsulta.get("sfCiepe")?.setValue("ADIMPLENTE");
          this.formConsulta.get("associadoCiepe")?.setValue("NÃO");
        }
        this.vlCiepe = response.ciepe?.valor != null && response.ciepe.statusInadimplencia == "Inadimplente" ? response.ciepe?.valor : 0;

        // SENAI
        this.formConsulta.get("sfSenai")?.setValue(
          response.senai?.statusInadimplencia
            ? response.senai.statusInadimplencia.toUpperCase()
            : "ADIMPLENTE"
        );
        this.vlSenai = response.senai?.valor != null && response.senai.statusInadimplencia == "Inadimplente" ? response.senai?.valor : 0;

        this.getSindicatos(cnpj);
        this.setResult();
        this.spinner.hide();
      },
      error: () => {
        this.formConsulta.get("sfSesi")?.setValue("ADIMPLENTE");
        this.formConsulta.get("sfFiepe")?.setValue("ADIMPLENTE");
        this.formConsulta.get("sfIel")?.setValue("ADIMPLENTE");
        this.formConsulta.get("sfCiepe")?.setValue("ADIMPLENTE");
        this.formConsulta.get("associadoCiepe")?.setValue("ADIMPLENTE");
        this.formConsulta.get("sfSenai")?.setValue("ADIMPLENTE");
        this.SindicatoList = [];

        this.spinner.hide();
        this.setResult();
      }
    });
  }

  getSindicatos(cnpj: string) {
    this.consultaClienteService.buscarSindCliente(cnpj).subscribe({
      next: (response: any) => {
        this.SindicatoList = response;
      }
    })
  }

  validateCategori(categori: string): string {
    switch (categori) {
      case "284680000":
        return "COMUNIDADE";

      case "284680001":
        return "INDÚSTRIA NÃO CONTRIBUINTE";

      case "284680002":
        return "INDÚSTRIA CONTRIBUINTE";

      default:
        return "CATEGORIA NÃO CADASTRADA";
    }
  }

  setDiscount(): number {

    const hasDebt =
      this.formConsulta.get("sfSesi")?.value == "INADIMPLENTE" ||
      this.formConsulta.get("sfSenai")?.value == "INADIMPLENTE" ||
      this.formConsulta.get("sfIel")?.value == "INADIMPLENTE" ||
      this.formConsulta.get("sfFiepe")?.value == "INADIMPLENTE" ||
      this.formConsulta.get("sfCiepe")?.value == "INADIMPLENTE";

    if (hasDebt) return 1;

    if (this.formConsulta.get("uf")?.value != "PE") return 0;

    

    const temDesconto20 =
      this.isSistemaFiepe() ||
      (this.formConsulta.get("associadoCiepe")?.value == "SIM"  && this.formConsulta.get("segmentoCnae")?.value !== "COMUNIDADE") ||
      this.IsSindicato ||
      this.IsSistemaFiepe ||
      (this.formConsulta.get("segmentoCnae")?.value === "INDÚSTRIA CONTRIBUINTE" && this.formConsulta.get("status")?.value == "SINDICALIZADA");

    if (temDesconto20) {
      return 20;
    }

    const isMicroOuPequena =
      this.formConsulta.get("porte")?.value.includes("PEQUE") ||
      this.formConsulta.get("porte")?.value.includes("MICRO");

    const temDesconto10 =
      isMicroOuPequena ||
      this.formConsulta.get("segmentoCnae")?.value === "INDÚSTRIA CONTRIBUINTE" ||
      (this.formConsulta.get("segmentoCnae")?.value === "INDÚSTRIA NÃO CONTRIBUINTE" && this.formConsulta.get("status")?.value == "SINDICALIZADA");

    if(this.formConsulta.get("razaoSocial")?.value.includes("SIND") && this.IsAssociadoFiepe) return 20;

    if (temDesconto10) {
      return 10;
    }


    return 0;
  }

  setResult(): void {
    if (this.setDiscount() == 20) {
      this.resultLabel = "Cliente ELEGÍVEL A 20% de desconto";
      this.resultBody = "Por ser indústria associada ao CIEPE ou Indústria contribuinte do SESI e SENAI vinculada a Sindicato Patronal da FIEPE ou por ser Entidade do Sistema FIEPE ou por ser Sindicato filiado à FIEPE a entidade do Sistema FIEPE, o cliente é elegível a 20% de desconto. Observação: Para produtos de saúde e lazer do SESI, o limite de idade para filhos e enteados do trabalhador elegível é até 21 anos ou até 24 anos, se for universitário ou cursando escola técnica de segundo grau, ou em qualquer idade, quando incapacitado física ou mentalmente para o trabalho.";
    }
    else if (this.setDiscount() == 10) {
      this.resultLabel = "Cliente ELEGÍVEL A 10% de desconto";
      this.resultBody = "Por ser indústria contribuinte do SESI e SENAI ou por ser Indústria Não Contribuinte associada a sindicato Patronal da FIEPE ou por ser MPE, o cliente é elegível a 10% de desconto. Observação: Para produtos de saúde e lazer do SESI, o limite de idade para filhos e enteados do trabalhador elegível é até 21 anos ou até 24 anos, se for universitário ou cursando escola técnica de segundo grau, ou em qualquer idade, quando incapacitado física ou mentalmente para o trabalho.";
    }
    else if (this.setDiscount() == 1) {
      this.resultLabel = "Cliente NÃO elegível devido a pendência(s) financeira(s)";
      this.resultBody = "O cliente apresenta débito com alguma das entidades do sistema FIEPE. Solicite à empresa que verifique a pendência com a entidade responsável. Paralelamente, encaminhe a situação à entidade responsável, para que ela possa agilizar a solução.";
    }
    else {
      this.resultLabel = "Cliente não contemplado pela Política de Descontos";
      this.resultBody = "O cliente não atende aos requisitos da Política de Descontos do Sistema FIEPE. Verifique a possibilidade de associação a um sindicato patronal filiado a FIEPE, de associação ao CIEPE ou a possibilidade de contribuição para SESI e SENAI.";
    }
  }

  formatDebit(valor: any): string {
    if (valor === null || valor === undefined || valor === '') return 'R$ 0,00';

    const numero = Number(valor.toString().replace(',', '.'));

    if (isNaN(numero)) return 'R$ 0,00';

    return numero.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  searchClient() {
    this.getSegmentoCnae();
  }

  clearFields(): void {
    this.formConsulta.get('cnpj')?.setValue('');
    this.formConsulta.get('razaoSocial')?.setValue('');
    this.formConsulta.get('nomeFantasia')?.setValue('');
    this.formConsulta.get('logradouro')?.setValue('');
    this.formConsulta.get('uf')?.setValue('');
    this.formConsulta.get('cep')?.setValue('');
    this.formConsulta.get('cidade')?.setValue('');
    this.formConsulta.get('bairro')?.setValue('');
    this.formConsulta.get('descricaoSituacaoCadastral')?.setValue('');
    this.formConsulta.get('cnaeFiscal')?.setValue('');
    this.formConsulta.get('status')?.setValue('');
    this.formConsulta.get('segmentoCnae')?.setValue('');
    this.formConsulta.get('porte')?.setValue('');
    this.formConsulta.get('associadoCiepe')?.setValue('');
    this.formConsulta.get('stFiepe')?.setValue('');
    this.formConsulta.get('stCiepe')?.setValue('');
    this.formConsulta.get('stIel')?.setValue('');
    this.formConsulta.get('stSesi')?.setValue('');
    this.formConsulta.get('stSenai')?.setValue('');
    this.SindicatoList = [];
    this.cnpj = "";
    this.resultLabel = "";
    this.resultBody = "";
    this.IsSindicato = false;
    this.IsSistemaFiepe = false;
    this.vlSesi = 0;
    this.vlSenai = 0;
    this.vlIel = 0;
    this.vlCiepe = 0;
    this.vlFiepe = 0;
  }

  setInfoCliFormValue(response: any) {
    const endereco = `${response.logradouro ? response.logradouro : ''} Nº ${response.numero ? response.numero : ''}`;
    this.formConsulta.get('razaoSocial')?.setValue(response.razao_social ? response.razao_social : 'N/A');
    this.formConsulta.get('nomeFantasia')?.setValue(response.nome_fantasia ? response.nome_fantasia : 'N/A');
    this.formConsulta.get('logradouro')?.setValue(endereco ? endereco : 'N/A');
    this.formConsulta.get('cep')?.setValue(response.cep ? response.cep : 'N/A');
    this.formConsulta.get('cidade')?.setValue(response.municipio ? response.municipio : 'N/A');
    this.formConsulta.get('uf')?.setValue(response.uf ? response.uf : 'N/A');
    this.formConsulta.get('bairro')?.setValue(response.bairro ? response.bairro : 'N/A');
    this.formConsulta.get('descricaoSituacaoCadastral')?.setValue(response.descricao_situacao_cadastral ? response.descricao_situacao_cadastral : 'N/A');
    this.formConsulta.get('porte')?.setValue(response.porte ? response.porte : 'N/A');
    this.formConsulta.get('cnaeFiscal')?.setValue(response.cnae_fiscal ? `${response.cnae_fiscal} - ${response.cnae_fiscal_descricao}` : 'N/A');
  }

  setInfoCliFormValueBackup(response: any) {
    const endereco = `${response.estabelecimento.logradouro ? response.estabelecimento.logradouro : ''} Nº ${response.estabelecimento.numero ? response.estabelecimento.numero : ''}`;
    this.formConsulta.get('razaoSocial')?.setValue(response.razao_social ? response.razao_social.toUpperCase() : 'N/A');
    this.formConsulta.get('nomeFantasia')?.setValue(response.estabelecimento.nome_fantasia ? response.estabelecimento.nome_fantasia.toUpperCase() : 'N/A');
    this.formConsulta.get('logradouro')?.setValue(endereco ? endereco : 'N/A');
    this.formConsulta.get('cep')?.setValue(response.estabelecimento.cep ? response.estabelecimento.cep : 'N/A');
    this.formConsulta.get('cidade')?.setValue(response.estabelecimento.cidade.nome ? response.estabelecimento.cidade.nome.toUpperCase() : 'N/A');
    this.formConsulta.get('uf')?.setValue(response.estabelecimento.estado.sigla ? response.estabelecimento.estado.sigla : 'N/A');
    this.formConsulta.get('bairro')?.setValue(response.estabelecimento.bairro ? response.estabelecimento.bairro : 'N/A');
    this.formConsulta.get('descricaoSituacaoCadastral')?.setValue(response.estabelecimento.situacao_cadastral ? response.estabelecimento.situacao_cadastral.toUpperCase() : 'N/A');
    this.formConsulta.get('porte')?.setValue(response.porte.descricao ? response.porte.descricao.toUpperCase() : 'N/A');
    this.formConsulta.get('cnaeFiscal')?.setValue(response.estabelecimento.atividade_principal ? `${response.estabelecimento.atividade_principal.id} - ${response.estabelecimento.atividade_principal.descricao}` : 'N/A');
  }

  isSistemaFiepe(): boolean {
    if (this.formConsulta.get("nomeFantasia")?.value.includes("SESI") ||
      this.formConsulta.get("nomeFantasia")?.value.includes("SENAI") ||
      this.formConsulta.get("nomeFantasia")?.value.includes("FIEPE") ||
      this.formConsulta.get("nomeFantasia")?.value.includes("IEL") ||
      this.formConsulta.get("nomeFantasia")?.value.includes("CIEPE")) {
      return true;
    }
    return false;
  }
}

