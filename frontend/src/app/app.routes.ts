import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: "",
        loadComponent: () => import('./pages/home/home').then(m => m.Home),
        title: "Today wild club",
    },
    {
        path: "authenticate",
        loadComponent: () => import('./pages/authenticate/authenticate').then(m => m.Authenticate),
        title: "Today wild club | Log-in",
    },
    {
        path: "wishlist",
        loadComponent: () => import('./pages/wishlist/wishlist').then(m => m.Wishlist),
        title: "Today wild club | Wishlist",
    },
    {
        path: "shop",
        loadComponent: () => import('./pages/shop/shop').then(m => m.Shop),
        title: "Today wild club | Loja",
    },
    {
        path: "cart",
        loadComponent: () => import('./pages/cart/cart').then(m => m.Cart),
        title: "Today wild club | Carrinho",
    },
];
