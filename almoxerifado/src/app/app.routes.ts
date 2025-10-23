import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { InicioComponent } from './inicio/inicio.component';
import { ProdRegComponent } from './produto/produto';
import { EstoqueComponent  } from './estoque/estoque.component';
import { UserRegComponent } from './usuario/usuario';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'inicio', component: InicioComponent },
  { path: 'produto', component: ProdRegComponent },
  { path: 'estoque', component: EstoqueComponent },
  { path: 'register', component: UserRegComponent }
];
