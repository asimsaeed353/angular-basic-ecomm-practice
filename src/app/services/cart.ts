import { computed, Injectable, signal } from '@angular/core';
import { Product } from '../models/products.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  // cart signal
  cart = signal<Product[]>([]);

  // check if item exists in the cart
  getCartItem(product: Product) {
    return this.cart().some((item) => item.id === product.id);
  }

  addToCart(product: Product) {
    const item = this.getCartItem(product);

    if (item) {
      this.cart.update(cart =>
        cart.map(i =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      );
    } else {
      this.cart.set([...this.cart(), product]);
    }
  }

  removeFromCart(product: Product) {
    this.cart.update((cart) => cart.filter((p) => p.id !== product.id));
  }

  totalPrice = computed(() => {
    return this.cart().reduce((sum, product) => sum + (product.price * product.quantity), 0);
  });
}
