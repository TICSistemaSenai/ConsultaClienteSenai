import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConsultaClienteService {

 url: string = `${environment.INTERNAL_API || 'http://localhost:3001/consulta'}`

  constructor(private http: HttpClient) { }

  public consultarCliente(cnpj: string) {
    const url = `${environment.BRASILAPI || 'https://brasilapi.com.br/api'}/cnpj/v1/${cnpj}`;
    return this.http.get(url);
  }

  public consultarClienteBackup(cnpj: string) {
    const url = `${environment.BACKUP_API || 'https://publica.cnpj.ws'}/cnpj/${cnpj}`;
    return this.http.get(url);
  }

  public consultarSegmento(cnpj: string) {
    const url = `${environment.API_URL || 'https://consultacliente.pe.sesi.org.br:8443/api'}/segmento-por-cnpj/`;
    let params = new HttpParams();
    if (cnpj) params = params.set('cnpj', cnpj);
    return this.http.get(url, { params });
  }

  public buscarSindCliente(cnpj: string) {
    return this.http.get(`${this.url}/sindicato-cliente/${cnpj}`);
  }

  public buscarInfoCliente(cnpj: string) {
    return this.http.get(`${this.url}/informacao-cliente/${cnpj}`);
  }

  public buscarStatusCliente(cnpj: string) {
    return this.http.get(`${this.url}/status-completo/${cnpj}`);
  }
}
