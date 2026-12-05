import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';
import { OrderCardComponent } from '../order-card/order-card.component';

@Component({
  selector: 'app-orders-page',
  imports: [CommonModule, OrderCardComponent],
  templateUrl: './orders-page.component.html',
  styleUrl: './orders-page.component.css'
})
export class OrdersPageComponent {
  orders: any[] = [];

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.api.getAllOrders().subscribe(data => {
      this.orders = data?.orders
      console.log(this.orders);
    })
  }

}
