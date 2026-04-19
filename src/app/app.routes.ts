import { Routes } from '@angular/router';
import { HomePage } from './features/home/home-page';
import { MenuPage } from './features/menu/menu-page';

export const routes: Routes = [
    {path: '',component: HomePage},
    {path: 'menu', component: MenuPage},
];
