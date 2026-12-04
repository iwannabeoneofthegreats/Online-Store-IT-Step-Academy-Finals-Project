import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Routes } from '@angular/router';
import { AuthService } from './services/auth';
import { CartService } from './services/cart';
import { Main } from './pages/main/main/main';
import { Products } from './pages/products/products';
import { Shop } from './pages/shop/shop';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Cart } from './pages/cart/cart';
import { Profile } from './pages/profile/profile';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Favorites } from './pages/favorites/favorites';

const requireCartAuthentication = () => {
  const authService = inject(AuthService);
  if (authService.isAuthenticated()) {
    return true;
  }

  inject(CartService).requireLogin();
  return inject(Router).parseUrl('/auth/login');
};

const requireProfileAuthentication = () =>
  inject(AuthService).isAuthenticated() || inject(Router).parseUrl('/auth/login');

export const routes: Routes = [
  { path: '', component: Main },
  { path: 'auth/login', loadComponent: () => import('./pages/login/login').then(m => m.Login) },
  { path: 'auth/register', loadComponent: () => import('./pages/register/register').then(m => m.Register) },
  { path: 'auth/forgot-password', loadComponent: () => import('./pages/forgot-password/forgot-password').then(m => m.ForgotPassword) },
  { path: 'shops', loadComponent: () => import('./pages/shop/shop').then(m => m.Shop) },
  { path: 'product/:id', loadComponent: () => import('./pages/product-detail/product-detail').then(m => m.ProductDetail) },
  { path: 'cart', loadComponent: () => import('./pages/cart/cart').then(m => m.Cart), canActivate: [requireCartAuthentication] },
  { path: 'profile', loadComponent: () => import('./pages/profile/profile').then(m => m.Profile), canActivate: [requireProfileAuthentication] },
  { path: 'favorites', loadComponent: () => import('./pages/favorites/favorites').then(m => m.Favorites), canActivate: [requireProfileAuthentication] },
  { path: 'shop', pathMatch: 'full', redirectTo: 'shops' },
  { path: 'categories', pathMatch: 'full', redirectTo: 'shops' },
  { path: 'categories/:id', loadComponent: () => import('./pages/products/products').then(m => m.Products) },
];
