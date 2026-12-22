
import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-summary.html',
  styleUrl: './order-summary.css'
})
export class OrderSummary {
  customerName = input<string>('');
  selectedProduct = input<Product | null>(null);
  quantity = input<number>(1);

  totalAmount = computed(() => {
    const product = this.selectedProduct();

    if (!product) {
      return 0;
    }

    return product.unitPrice * this.quantity();
  });
}
