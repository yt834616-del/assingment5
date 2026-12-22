import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrderConfigurator } from './order-configurator';

describe('OrderConfigurator', () => {
  let component: OrderConfigurator;
  let fixture: ComponentFixture<OrderConfigurator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderConfigurator],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderConfigurator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
