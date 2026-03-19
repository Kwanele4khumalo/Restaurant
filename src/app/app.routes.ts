import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { MenuPage } from './menu-page/menu-page';

export const routes: Routes = [
    {path: '',component: HomePage},
    {path: 'menu', component: MenuPage},
];
