import { Component, ViewChild } from '@angular/core';
import { CheckoutAddressComponent } from "../checkout-address/checkout-address.component";
import { CheckoutPaymentComponent } from "../checkout-payment/checkout-payment.component";
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Store } from '@ngrx/store';
import { Cart } from '../../../models/cart.model';
import { Observable } from 'rxjs';
import { RouterLink } from '@angular/router';
import { Address } from '../../../models/address.model';
import { clearCart } from '../../store/actions/cart.action';

@Component({
  selector: 'app-checkout-page',
  imports: [CheckoutAddressComponent, CheckoutPaymentComponent, CommonModule, RouterLink],
  templateUrl: './checkout-page.component.html',
  styleUrl: './checkout-page.component.css'
})
export class CheckoutPageComponent {
  checkoutStep = 1;
  address: Address = {
    firstName: '',
    lastName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    country: '',
    postalCode: 0
  };
  cart$: Observable<Cart>;
  alert = false

  @ViewChild(CheckoutAddressComponent) child!: CheckoutAddressComponent;

  constructor(private api:ApiService, private store:Store<{Cart: Cart}>) {
    this.cart$ = store.select("Cart");
  }

  checkFields(address: Address):boolean {
    if(address.firstName === "" || address.lastName === "" || address.addressLine1 === "" || address.addressLine2 === "" || address.city === "" || address.state === "" || address.country === "" || address.postalCode === 0)
      return false
    else
      return true
  }

  nextStep(cart: Cart) {
    if(this.checkoutStep < 3) {
      if(this.checkoutStep === 1) {
        this.child.handleAddress()
        if(!this.checkFields(this.address)) {
          this.alert = true
          setTimeout(() => {
            this.alert = false
          }, 2000);
        }
        else {
          this.checkoutStep += 1
        }
      }
      else if(this.checkoutStep === 2) {
        this.handleOrder(cart)
        this.checkoutStep += 1
      }

      console.log(this.checkoutStep);

    }
  }

  previousStep() {
    if(this.checkoutStep > 1) {
      this.checkoutStep -= 1
    }
  }

  handleAddress(address: Address) {
    if(Number.isNaN(address.postalCode)) {
      this.address = address;
      this.address.postalCode = 0
    }
    else {
      this.address = address;
    }
    
    console.log(this.address); 
  }

  handleOrder(cart: Cart) {
    const orderItems = cart.products.map(item => {
      return {
        productId: item.id,
        quantity: item.quantity,
        price: item.price
      }
    })

    const payload = {
      totalPrice: cart.totalPrice,
      address: this.address,
      orderItems
    }

    console.log(payload);
    this.api.createOrder(payload).subscribe(() => {
      this.store.dispatch(clearCart())
    })
  }
}
