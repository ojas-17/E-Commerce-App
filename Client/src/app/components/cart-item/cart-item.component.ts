import { Component, Input } from '@angular/core';
import { Product } from '../../../models/product.model';
import { Store } from '@ngrx/store';
import { Cart } from '../../../models/cart.model';
import { Observable } from 'rxjs';
import { addItem, removeItem } from '../../store/actions/cart.action';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart-item',
  imports: [CommonModule],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css'
})
export class CartItemComponent {
  @Input() product: Product | null = null
  cart$: Observable<Cart>;

  constructor(private store:Store<{Cart: Cart}>) {
    this.cart$ = store.select("Cart")
  }

  getProductQuantity(cart: Cart) {
      let product = cart.products.find(item => item.id === this.product?.id)
      return product?.quantity
    }
    
    addItemToCart() {
      if(this.product) {
        this.store.dispatch(addItem({payload: {
          ...this.product,
          quantity: 1
        }}))
      }
    }
  
    removeItemFromCart() {
      if(this.product) {
        this.store.dispatch(removeItem({payload: {
          ...this.product,
          quantity: 1
        }}))
      }
    }

}
