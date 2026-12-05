import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { FormsModule } from '@angular/forms';
import { ReplaceCategoryPipe } from '../../pipes/replace-category.pipe';
import { CommonModule } from '@angular/common';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-add-product-popup',
  imports: [FormsModule, CommonModule, ReplaceCategoryPipe],
  templateUrl: './add-product-popup.component.html',
  styleUrl: './add-product-popup.component.css',
  providers: [ReplaceCategoryPipe]
})
export class AddProductPopupComponent {
  @Output() emitter = new EventEmitter<boolean>;
  categories: string[] = []
  name = "";
  description = "";
  imageUrl = "";
  category = "";
  price = "";
  quantity = "";

  @Input() product: Product|null = null;

  constructor(private api: ApiService, private replaceCategoryPipe: ReplaceCategoryPipe) { }

  ngOnInit() {
    this.api.getCategories().subscribe(data => {
      this.categories = data.categories
      this.categories = this.categories.slice(1)
      // console.log(this.categories);
    })

    if(this.product) {
      this.name = this.product.name
      this.description = this.product.description
      this.imageUrl = this.product.imageUrl
      this.category = this.product.category
      this.price = this.product.price.toString()
      this.quantity = this.product.quantity.toString()
    }
  }

  closePopUp() {
    this.emitter.emit(false)
  }

  checkFields(): boolean {
    if(this.name === "" || this.description === "" || this.imageUrl === "" || this.category === "" || this.price === "" || this.quantity === "") {
      return false
    }
    else {
      return true
    }
  }

  handleAddProduct() {
    if(this.checkFields()) {
      if(!(Number.isNaN(parseInt(this.price)) || Number.isNaN(parseInt(this.quantity)))) {
        if(this.product) {
          let payload = {
            id: this.product.id,
            name: this.name,
            description: this.description,
            imageUrl: this.imageUrl,
            category: this.category,
            price: parseInt(this.price),
            quantity: parseInt(this.quantity)
          }

          this.api.UpdateProduct(this.product.id.toString(), payload).subscribe(data => {
            this.closePopUp()
            // console.log(data);
          })
        }
        else {
          let payload = {
            name: this.name,
            description: this.description,
            imageUrl: this.imageUrl,
            category: this.category,
            price: parseInt(this.price),
            quantity: parseInt(this.quantity)
          }

          this.api.addProduct(payload).subscribe(data => {
            this.closePopUp()
            // console.log(data);
          })
        }
      }
    }
  }
}
