import { Component, WritableSignal, effect, signal } from '@angular/core';
import { Product } from '../../../models/product.model';
import { ApiService } from '../../services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductCardComponent } from "../product-card/product-card.component";
import { ReplaceCategoryPipe } from '../../pipes/replace-category.pipe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-page',
  imports: [ProductCardComponent, ReplaceCategoryPipe, CommonModule],
  templateUrl: './search-page.component.html',
  styleUrl: './search-page.component.css'
})
export class SearchPageComponent {
  products: Product[] = [];
  categories: string[] = [];
  sortByOptions = ["Name", "Price", "Category"];
  orderByOptions = ["Ascending", "Descending"];
  query = signal<string>("");
  category = signal<string>("");
  sortBy = signal<string>("");
  orderBy = signal<string>("");

  page = signal(1);
  totalPages = signal(1);

  constructor(private api: ApiService, private route: ActivatedRoute, private router: Router) {
    effect(() => {
      api.getAllProducts(this.query(), this.category(), this.sortBy(), this.orderBy(), this.page()).subscribe(data => {
        this.products = data.products
        this.totalPages.set(data.totalPages)
        window.scrollTo(0, 0)
        // console.log(data);
      })
      // router.navigate(['/search'])
    });
  }

  ngOnInit() {
    this.route.queryParamMap.subscribe(queryParams => {
      this.query.set(queryParams.get('query') || "")
      this.category.set(queryParams.get('category') || "")
      this.sortBy.set(queryParams.get('sortBy') || "")
      this.orderBy.set(queryParams.get('orderBy') || "")
    })

    this.api.getCategories().subscribe(data => {
      this.categories = data.categories
      console.log(this.categories);
      
    })
  }

  ngOnChanges() {

  }

  changeCategory(val: string) {
    this.category.set(val)
    this.page.set(1)
  }

  changeSortBy(val: string) {
    this.sortBy.set(val)
    this.page.set(1)
  }

  changeOrderBy(val: string) {
    this.orderBy.set(val)
    this.page.set(1)
  }

  nextPage() {
    this.page.update(val => val < this.totalPages() ? val + 1 : val)
  }

  prevPage() {
    this.page.update(val => val > 1 ? val - 1 : val)
  }

}
