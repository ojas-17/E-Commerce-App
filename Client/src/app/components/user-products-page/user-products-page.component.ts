import { Component, effect, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Product } from '../../../models/product.model';
import { ActivatedRoute } from '@angular/router';
import { ProductCardComponent } from "../product-card/product-card.component";
import { CommonModule } from '@angular/common';
import { AddProductPopupComponent } from "../add-product-popup/add-product-popup.component";
import { DeleteProductPopupComponent } from "../delete-product-popup/delete-product-popup.component";

@Component({
  selector: 'app-user-products-page',
  imports: [ProductCardComponent, CommonModule, AddProductPopupComponent, DeleteProductPopupComponent],
  templateUrl: './user-products-page.component.html',
  styleUrl: './user-products-page.component.css'
})
export class UserProductsPageComponent {
  userId = signal("")
  products: Product[] = [];
  page = signal(1);
  totalPages = signal(1);
  addProductPopUp = signal(false);
  editProductPopUp = signal(false);
  deleteProductPopUp = signal(false);
  editProduct: Product|null = null;
  deleteProduct: Product|null = null;

  constructor(private api: ApiService, private route: ActivatedRoute) {
    effect(() => {
      api.getUserProducts(this.userId(), this.page()).subscribe(data => {
        this.products = data.products
        this.totalPages.set(data.totalPages)
        window.scrollTo(0, 0)
      })
    })
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.userId.set(params.get('id') || "")
    })
  }

  nextPage() {
    this.page.update(val => val < this.totalPages() ? val + 1 : val)
  }

  prevPage() {
    this.page.update(val => val > 1 ? val - 1 : val)
  }

  openPopUp() {
    this.addProductPopUp.set(true)
  }

  closePopUp(val: boolean) {
    this.addProductPopUp.set(false)
    this.editProductPopUp.set(false)
    this.deleteProductPopUp.set(false)

    this.api.getUserProducts(this.userId(), this.page()).subscribe(data => {
      this.products = data.products
      this.totalPages.set(data.totalPages)
    })

  }

  handleEditPopUp(product: Product) {
    this.editProduct = product
    this.editProductPopUp.set(true)
  }

  handleDeletePopUp(product: Product) {
    this.deleteProduct = product
    this.deleteProductPopUp.set(true)
  }
}
