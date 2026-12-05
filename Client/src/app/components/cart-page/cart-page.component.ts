import { Component, OnChanges } from '@angular/core';
import { Store } from '@ngrx/store';
import { Cart } from '../../../models/cart.model';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-cart-page',
  imports: [CommonModule, CartItemComponent],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.css'
})
export class CartPageComponent {
  cart$:Observable<Cart>
  user$:Observable<User>
  loginPopUp = false

  constructor(private store:Store<{Cart:Cart, User:User}>, private router:Router) {
    this.cart$ = store.select("Cart")
    this.user$ = store.select("User")
  }

  // ngOnChanges():void {
  //   console.log(this.cart$)
  // }

  proceedToCheckout() {
    this.user$.subscribe(user => {
      if(user.id === "") {
        console.log(user)
        this.loginPopUp = true
      }
      else {
        this.router.navigate(['/checkout'])
      }
    });
  }

  navigateToLogin() {
    this.loginPopUp = false
    this.router.navigate(['/login'])
  }

}
