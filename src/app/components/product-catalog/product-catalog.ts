
import { Component, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
@Component({
  selector: 'app-product-catalog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-catalog.html',
  styleUrl: './product-catalog.css'
})
export class ProductCatalog {
  products: Product[] = [
    {
      id: 1,
      name: 'Mechanical Keyboard',
      category: 'Keyboard',
      unitPrice: 2490,
      description: 'Comfortable mechanical keyboard for typing.'
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      category: 'Mouse',
      unitPrice: 1290,
      description: 'Wireless mouse for daily computer use.'
    },
    {
      id: 3,
      name: 'USB-C Hub',
      category: 'Accessory',
      unitPrice: 890,
      description: 'USB-C hub with multiple connection ports.'
    }
  ];

  selectedProduct = signal<Product | null>(null);

  productSelected = output<Product>();
  customerNameChanged = output<string>();

  onCustomerNameChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.customerNameChanged.emit(value);
  }

  selectProduct(product: Product) {
    this.selectedProduct.set(product);
    this.productSelected.emit(product);
  }
}
