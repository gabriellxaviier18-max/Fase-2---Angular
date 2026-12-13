import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Cadastro } from './cadastro/cadastro';
import { Estatisticas } from './estatisticas/estatisticas';
import { Obrigado } from './obrigado/obrigado';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'FreeFire - Home' },
  { path: 'cadastro', component: Cadastro, title: 'FreeFire - Cadastro de Jogadores' },
  { path: 'estatisticas', component: Estatisticas, title: 'FreeFire - Estatísticas' },
  { path: 'obrigado', component: Obrigado, title: 'FreeFire - Inscrição enviada' },
  { path: '**', redirectTo: 'home' }
];
