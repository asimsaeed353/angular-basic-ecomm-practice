import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/products.model';
import { CartService } from '../../../services/cart';
import { Button } from '../../../components/button/button';

@Component({
  selector: 'app-cart-item',
  imports: [Button],
  template: `
    <div class="flex justify-between items-center p-4 shadow-lg rounded-lg border border-gray-300">
      <div class="flex items-center gap-5">
        <img [src]="item().image" class="w-[50px] h-[50px] object-contain " />
        <div class="grid gap-2">
          <h4 class="font-bold ">{{ item().title }}</h4>
          <p>{{ '$' + item().price }}</p>
          <p>
            Quantity: <span class="font-bold">{{ item().quantity }}</span>
          </p>
        </div>
      </div>
      <app-button label="Remove" (btnClicked)="removeFromCart(item())" />
    </div>
  `,
  styles: ``,
})
export class CartItem {
  cartService = inject(CartService);
  item = input.required<Product>();

  removeFromCart(product: Product) {
    this.cartService.removeFromCart(product);
  }
}
