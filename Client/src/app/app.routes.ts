import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductsPageComponent } from './components/products-page/products-page.component';
import { CartPageComponent } from './components/cart-page/cart-page.component';
import { OrdersPageComponent } from './components/orders-page/orders-page.component';
import { ProfilePageComponent } from './components/profile-page/profile-page.component';
import { LoginPageComponent } from './components/login-page/login-page.component';
import { SignupPageComponent } from './components/signup-page/signup-page.component';
import { CheckoutPageComponent } from './components/checkout-page/checkout-page.component';
import { SearchPageComponent } from './components/search-page/search-page.component';
import { UserProductsPageComponent } from './components/user-products-page/user-products-page.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'login',
        component: LoginPageComponent
    },
    {
        path: 'register',
        component: SignupPageComponent
    },
    {
        path: 'user-products/:id',
        component: UserProductsPageComponent
    },
    {
        path: 'products',
        component: ProductsPageComponent
    },
    {
        path: 'cart',
        component: CartPageComponent
    },
    {
        path: 'orders',
        component: OrdersPageComponent
    },
    {
        path: 'profile',
        component: ProfilePageComponent
    },
    {
        path: 'checkout',
        component: CheckoutPageComponent
    },
    {
        path: 'orders',
        component: OrdersPageComponent
    },
    {
        path: 'search',
        component: SearchPageComponent
    }
];
