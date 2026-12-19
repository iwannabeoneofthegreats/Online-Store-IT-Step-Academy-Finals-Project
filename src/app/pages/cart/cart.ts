import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { ProductRating } from '../../components/product-rating/product-rating';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, ProductRating, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  readonly cartService = inject(CartService);
  readonly toastVisible = signal(false);
  readonly successMessage = signal('');

  checkout() {
    this.cartService.checkout();
  }

removeItem(itemId: number): void {
  this.cartService.remove(itemId);

  this.successMessage.set('Item successfully removed from your cart.');
  this.toastVisible.set(true);

  setTimeout(() => {
    this.toastVisible.set(false);
  }, 2600);

  setTimeout(() => {
    this.successMessage.set('');
  }, 3000);
}
}