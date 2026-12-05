import { Component, signal, Signal, WritableSignal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Cart } from '../../../models/cart.model';
import { CommonModule } from '@angular/common';
import { User } from '../../../models/user.model';
import { AccountPopupComponent } from "../account-popup/account-popup.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink, RouterLinkActive, CommonModule, AccountPopupComponent, FormsModule],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {
  cart$:Observable<Cart>;
  user$:Observable<User>;

  query = "";

  popUp = signal(false);

  constructor(private store:Store<{Cart: Cart, User: User}>, private router: Router) {
    this.cart$ = store.select("Cart")
    this.user$ = store.select("User")
  }

  togglePopUp() {
    this.popUp.update(val => !val)
  }

  search(event?: KeyboardEvent) {
    if(this.query !== "") {
      if(event) {
        if(event.key === 'Enter') {
          this.router.navigate(['/search'], { queryParams: {query: this.query}})
        }
      }
      else {
        this.router.navigate(['/search'], { queryParams: {query: this.query}})
      }
    }
  }
}
