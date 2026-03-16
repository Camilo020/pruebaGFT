import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
    title: 'Inicio — BTG',
  },
  {
    path: 'fondos',
    loadComponent: () =>
      import('./features/funds/funds-list/funds-list.component').then((m) => m.FundsListComponent),
    title: 'Fondos — BTG',
  },
  {
    path: 'historial',
    loadComponent: () =>
      import('./features/transactions/transaction-history/transaction-history.component').then(
        (m) => m.TransactionHistoryComponent,
      ),
    title: 'Historial — BTG',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
