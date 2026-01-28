import { CommonModule } from '@angular/common';
import { Component, Input, input } from '@angular/core';
import { NgxPrintModule } from 'ngx-print';

@Component({
  selector: 'app-print-file',
  standalone: true,
  imports: [CommonModule, NgxPrintModule],
  templateUrl: './print-file.component.html',
  styleUrl: './print-file.component.css'
})
export class PrintFileComponent {
  @Input() data: any
  @Input() template?: number

  formatCNPJ(cnpj: string): string {
    return cnpj
      .replace(/\D/g, '') // remove tudo que não for número
      .replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2}).*/, '$1.$2.$3/$4-$5');
  }

   formatDebit(valor?: any): string {
    if (valor === null || valor === undefined || valor === '') return 'R$ 0,00';

    // converte para número, trocando vírgula por ponto caso venha assim
    const numero = Number(valor.toString().replace(',', '.'));

    // se não virar número, retorna zero
    if (isNaN(numero)) return 'R$ 0,00';

    // formata para moeda brasileira
    return numero.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  formatDateTime(value?: any): string {
    if (!value) return '';
    const d = value instanceof Date ? value : new Date(value);
    if (isNaN(d.getTime())) return '';
    const day = d.getDate().toString().padStart(2, '0');
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const year = d.getFullYear().toString().slice(-2);
    const hours = d.getHours().toString().padStart(2, '0');
    const minutes = d.getMinutes().toString().padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  }
}
