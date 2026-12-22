
import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-order-configurator',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-configurator.html',
  styleUrl: './order-configurator.css'
})
export class OrderConfigurator {
  selectedProduct = input<Product | null>(null);
  currentQuantity = input<number>(1);

  quantityChanged = output<number>();

  onQuantityChange(event: Event) {
    const value = Number(
      (event.target as HTMLInputElement).value
    );

    if (value >= 1 && Number.isInteger(value)) {
      this.quantityChanged.emit(value);
    }
  }

  increaseQuantity() {
    this.quantityChanged.emit(this.currentQuantity() + 1);
  }

  decreaseQuantity() {
    if (this.currentQuantity() > 1) {
      this.quantityChanged.emit(this.currentQuantity() - 1);
    }
  }
}
