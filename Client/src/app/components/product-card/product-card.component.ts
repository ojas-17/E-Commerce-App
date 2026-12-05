import { Component, EventEmitter, Input, Output, OnChanges, signal } from '@angular/core';
import { Product } from '../../../models/product.model';
import { Store } from '@ngrx/store';
import { Cart } from '../../../models/cart.model';
import { Observable } from 'rxjs';
import { addItem, removeItem } from '../../store/actions/cart.action';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input() product:Product|null = null
  cart$:Observable<any>;
  menuAllowed = signal(false);
  showMenu = signal(false);
  showPopUp = signal(false);

  @Output() editPopupEmitter = new EventEmitter<Product>;
  @Output() deletePopupEmitter = new EventEmitter<Product>;

  constructor(private store:Store<{Cart:Cart}>) {
    this.cart$ = store.select("Cart")

  }

  ngOnInit() {
    let pageUrl = window.location.href
    if(pageUrl.includes('user-products')) {
      this.menuAllowed.set(true)
    }
  }

  productExistsIncart(cart: Cart):boolean {
    // cart.products && cart.products.find(item => item.id === product?.id)
    return cart.products.some(item => item.id === this.product?.id)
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

  handleMouseLeave() {
    this.showPopUp.set(false)
    this.showMenu.set(false)
  }

  handleEditPopup() {
    if(this.product) {
      this.editPopupEmitter.emit(this.product)
      this.handleMouseLeave()
    }
  }

  handleDeletePopup() {
    if(this.product) {
      this.deletePopupEmitter.emit(this.product)
      this.handleMouseLeave()
    }
  }
}
