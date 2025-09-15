import { afterNextRender, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ProductService, Product } from '../../services/product.service';
import { MetaService } from '../../services/meta.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  featuredProducts: Product[] = [];

  constructor(
    private router: Router,
    private productService: ProductService,
    private metaService: MetaService
  ) {
    this.loadFeaturedProducts();
  }
  private loadFeaturedProducts() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        // debugger;
        this.featuredProducts = products;
        // this.featuredProducts = this.getRandomItems(
        //   products,
        //   this.getRandomNumber(3, 20)
        // );
      },
      error: (error) => {
        console.error('Error loading featured products:', error);
      },
    });
  }

  viewProduct(productId: number) {
    this.router.navigate(['/product', productId]);
  }

  getRandomItems(array: Product[], count: number): Product[] {
    // Shuffle the array
    const shuffled = array.sort(() => 0.5 - Math.random());
    // Slice the first 'count' items
    return shuffled.slice(0, count);
  }

  getRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
