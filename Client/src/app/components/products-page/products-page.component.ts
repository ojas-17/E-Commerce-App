import { Component, OnInit, signal } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Product } from '../../../models/product.model';
import { ProductCardComponent } from '../product-card/product-card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products-page',
  imports: [ProductCardComponent, CommonModule],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.css'
})
export class ProductsPageComponent implements OnInit {
  products:Product[] = [];
  page = signal(1);
  totalPages = signal(1);

  constructor(private api:ApiService) { }

  ngOnInit(): void {
    this.getAllProducts()
  }

  nextPage() {
    this.page.update(val => val < this.totalPages() ? val + 1 : val)
    this.getAllProducts()
  }

  prevPage() {
    this.page.update(val => val > 1 ? val - 1 : val)
    this.getAllProducts()
  }

  getAllProducts() {
    this.api.getAllProducts("", "", "", "", this.page()).subscribe(data => {
      this.products = data.products
      this.totalPages.set(data.totalPages)
      window.scrollTo(0, 0)
      // console.log(this.page())
      // console.log(data)
    })
  }

}
