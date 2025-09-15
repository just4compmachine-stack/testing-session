import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ProductsComponent } from './components/products/products.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { ContactComponent } from './components/contact/contact.component';

export const routes: Routes = [
  { 
    path: '', 
    component: HomeComponent, 
    data: { 
      title: 'Home - Angular SSR App',
      description: 'Welcome to our Angular 18 SSR application with modern features and SEO optimization'
    } 
  },
  { 
    path: 'about', 
    component: AboutComponent, 
    data: { 
      title: 'About - Angular SSR App',
      description: 'Learn more about our Angular SSR application and its features'
    } 
  },
  { 
    path: 'products', 
    component: ProductsComponent, 
    data: { 
      title: 'Products - Angular SSR App',
      description: 'Browse our collection of products with server-side rendering'
    } 
  },
  { 
    path: 'product/:id', 
    component: ProductDetailComponent, 
    data: { 
      title: 'Product Detail - Angular SSR App',
      description: 'View detailed information about our products'
    } 
  },
  { 
    path: 'contact', 
    component: ContactComponent, 
    data: { 
      title: 'Contact - Angular SSR App',
      description: 'Get in touch with us through our contact form'
    } 
  },
  { path: '**', redirectTo: '' }
];