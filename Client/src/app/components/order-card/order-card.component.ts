import { DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-order-card',
  imports: [],
  templateUrl: './order-card.component.html',
  styleUrl: './order-card.component.css',
  providers: [DatePipe]
})
export class OrderCardComponent {
  @Input() order:any;

  constructor(private datePipe:DatePipe) { }

  ngOnInit() {
    this.order.orderDate = this.datePipe.transform(this.order?.orderDate, 'dd MMM yyyy')
    
    const stringAddress = {
      name: this.order?.address?.firstName + " " + this.order?.address?.lastName,
      addressLine1: this.order?.address?.addressLine1,
      addressLine2: this.order?.address?.addressLine2,
      city: this.order?.address?.city,
      state: this.order?.address?.state,
      country: this.order?.address?.country,
    }
    this.order.address = Object.values(stringAddress).join(', ')
  }
}
