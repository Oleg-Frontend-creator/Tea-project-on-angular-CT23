import {Component, OnDestroy} from '@angular/core';
import {Subscription} from "rxjs";
import {ProductType} from "../../../../types/product.type";
import {ProductService} from "../../../shared/services/product.service";

@Component({
  selector: 'app-product-catalog',
  templateUrl: './product-catalog.component.html',
  styleUrls: ['./product-catalog.component.scss']
})
export class ProductCatalogComponent implements OnDestroy {
  private subscriptionProducts: Subscription | null = null;
  public products: ProductType[] = [];

  constructor(public productService: ProductService) {
  }

  ngOnDestroy() {
    this.subscriptionProducts?.unsubscribe();
  }
}
