import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { Address } from '../../../models/address.model';

@Component({
  selector: 'app-checkout-address',
  imports: [FormsModule],
  templateUrl: './checkout-address.component.html',
  styleUrl: './checkout-address.component.css'
})
export class CheckoutAddressComponent {
  firstName = "";
  lastName = "";
  addressLine1 = "";
  addressLine2 = "";
  city = "";
  state = "";
  country = "";
  postalCode = "";

  @Output() emitter = new EventEmitter<Address>;

  handleAddress() {
    // const items = [this.firstName, this.lastName, this.addressLine1, this.addressLine2, this.city, this.state, this.country, this.postalCode]
    // const address = items.join(', ')
    // console.log(address);

    const address: Address = {
      firstName: this.firstName,
      lastName: this.lastName,
      addressLine1: this.addressLine1,
      addressLine2: this.addressLine2,
      city: this.city,
      state: this.state,
      country: this.country,
      postalCode: Number.parseInt(this.postalCode)
    }

    this.emitter.emit(address)
  }

}
