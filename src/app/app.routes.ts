import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { ProdutoComponent } from './pages/produto/produto.component';
import { EstoqueComponent } from './pages/estoque/estoque.component';

export const routes: Routes = [
    {path: '', component: LoginComponent},
    {path:
        'home',
        component: HomeComponent,
        children: [
            {path: 'produtos', component: ProdutoComponent},
            {path: 'estoque', component: EstoqueComponent}
        ]
        }
];
