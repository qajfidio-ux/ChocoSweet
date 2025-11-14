import { Routes } from '@angular/router';
import { TabsPage } from './pages/tabs/tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadComponent: () => import('./home/home.page').then(m => m.HomePage)
      },
      {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },

  // OUTSIDE TABS
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart.page').then(m => m.CartPage)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.page').then(m => m.AboutPage)
  },
  {
    path: 'developers',
    loadComponent: () => import('./pages/developers/developers.page').then(m => m.DevelopersPage)
  },
  {
    path: 'contact-us',
    loadComponent: () => import('./pages/contact-us/contact-us.page').then(m => m.ContactUsPage)
  },
  {
    path: 'company-history',
    loadComponent: () => import('./pages/company-history/company-history.page').then(m => m.CompanyHistoryPage)
  },
  {
    path: 'product-details/:id',
    loadComponent: () => import('./pages/product-details/product-details.page').then(m => m.ProductDetailsPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then(m => m.LoginPage)
  },
   {
    path: 'register',
    loadComponent: () => import('./register/register.page').then(m => m.RegisterPage),  // Correct usage for standalone component
  },
  {
    path: 'receipt',
    loadComponent: () => import('./receipt/receipt.page').then(m => m.ReceiptPage)
  },

  // 🚨 Keep wildcard LAST
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  },
  {
    path: 'splash',
    loadComponent: () => import('./pages/splash/splash.page').then( m => m.SplashPage)
  },

  {
    path: 'about-products',
    loadComponent: () => import('./pages/about-products/about-products.page').then( m => m.AboutProductsPage)
  }
];
