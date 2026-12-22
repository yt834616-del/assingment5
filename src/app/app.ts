import { Component, signal } from '@angular/core';
import { ProductCatalog } from './components/product-catalog/product-catalog';
import { OrderConfigurator } from './components/order-configurator/order-configurator';
import { Product } from './models/product.model';
import { OrderSummary } from './components/order-summary/order-summary';

@Component({
  imports: [ProductCatalog, OrderConfigurator, OrderSummary],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  customerName = signal<string>('');
  selectedProduct = signal<Product | null>(null);
  quantity = signal<number>(1);
  
  handleProductSelect(product: Product): void {
    this.selectedProduct.set(product);
    this.quantity.set(1);
  }

  handleCustomerChange(name: string): void {
    this.customerName.set(name);
  }

  handleQuantityChange(qty: number): void {
    this.quantity.set(qty);
  }
}
