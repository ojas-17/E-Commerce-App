import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../models/product.model';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delete-product-popup',
  imports: [CommonModule],
  templateUrl: './delete-product-popup.component.html',
  styleUrl: './delete-product-popup.component.css'
})
export class DeleteProductPopupComponent {
  @Input() product: Product|null = null;
  @Output() emitter = new EventEmitter<boolean>;

  constructor(private api: ApiService) { }


  closePopUp() {
    this.emitter.emit(false)
  }

  handleDeleteProduct() {
    if(this.product) {
      this.api.deleteProduct(this.product.id.toString()).subscribe(data => {
        this.closePopUp()
      })
    }
  }
}
