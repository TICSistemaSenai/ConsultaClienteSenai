import { Routes } from '@angular/router';
import { ConsultaClienteComponent } from './view/consulta-cliente/consulta-cliente.component';

export const routes: Routes = [
    { path: '', redirectTo: '/consulta-cliente', pathMatch: 'full' },
    { path: 'consulta-cliente', component: ConsultaClienteComponent }
];
