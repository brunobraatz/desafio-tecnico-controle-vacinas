import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage)
  },
  {
    path: 'pacientes-info',
    loadComponent: () => import('./pages/pacientes-info/pacientes-info.page').then(m => m.PacientesInfoPage)
  }, 
  {
    path: 'cronograma-vacinacao',
    loadComponent: () => import('./pages/cronograma-vacinacao/cronograma-vacinacao.page').then( m => m.CronogramaVacinacaoPage)
  },

  {
    path: 'vacinas-info',
    loadComponent: () => import('./pages/vacinas-info/vacinas-info.page').then(m => m.VacinasInfoPage)
  },
    {
    path: 'familia-detalhe',
    loadComponent: () => import('./pages/familia-detalhe/familia-detalhe.page').then( m => m.FamiliaDetalhePage)
  },

  {
    path: 'crianca-detalhe',
    loadComponent: () => import('./pages/crianca-detalhe/crianca-detalhe.page').then( m => m.CriancaDetalhePage)
  },

    {
    path: '**',
    redirectTo: 'home'
  },


];