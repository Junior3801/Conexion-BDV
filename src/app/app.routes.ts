import { Routes } from '@angular/router';
import { LoginPage } from './login/login';
import { DashboardPage } from './dashboard/dashboard';
import { SuccessPage } from './success/success';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginPage },
  { path: 'dashboard', component: DashboardPage },
  { path: 'success', component: SuccessPage },
  { path: '**', redirectTo: 'login' }
];

