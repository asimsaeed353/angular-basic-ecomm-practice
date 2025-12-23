import { Component, inject } from '@angular/core';
import { PrimaryButton } from '../../../components/primary-button/primary-button';
import { CartService } from '../../../services/cart';

@Component({
  selector: 'app-order-summary',
  imports: [PrimaryButton],
  template: `
    <div class="bg-slate-100 p-6 rounded-lg shadow-xl border-gray-300 flex flex-col gap-2">
      <h2 class="text-lg">Order Summary</h2>
      <p>
        Total: <span class="font-bold">{{ '$ ' + cartService.totalPrice() }}</span>
      </p>
      <app-primary-button label="Proceed To Checkout" />
    </div>
  `,
  styles: ``,
})
export class OrderSummary {
  cartService = inject(CartService);
}
