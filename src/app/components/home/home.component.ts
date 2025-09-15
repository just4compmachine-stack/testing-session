import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProductService, Product } from '../../services/product.service';
import { MetaService } from '../../services/meta.service';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  featuredProducts: Product[] = [];

  constructor(
    private router: Router,
    private productService: ProductService,
    private metaService: MetaService
  ) {}

  ngOnInit() {
    this.loadFeaturedProducts();
    this.setMetaTags();
  }

  private setMetaTags() {
    this.metaService.updateMetaTags({
      description:
        'Welcome to our Angular 18 SSR application featuring modern web development with server-side rendering',
      keywords:
        'Angular 18, SSR, Server-Side Rendering, Web Development, TypeScript',
      ogTitle: 'Angular SSR App - Modern Web Development',
      ogDescription:
        'Experience fast loading times and SEO optimization with our Angular 18 SSR application',
      twitterCard: 'summary_large_image',
    });
  }

  private loadFeaturedProducts() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.featuredProducts = products.slice(0, 3); // Show only first 3 products
      },
      error: (error) => {
        console.error('Error loading featured products:', error);
      },
    });
  }

  exploreProducts() {
    this.router.navigate(['/products']);
  }

  learnMore() {
    this.router.navigate(['/about']);
  }

  viewProduct(productId: number) {
    this.router.navigate(['/product', productId]);
  }
}
