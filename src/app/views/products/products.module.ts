import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductsRoutingModule } from './products-routing.module';
import {SharedModule} from "../../shared/shared.module";
import {ProductComponent} from "./product/product.component";
import {ProductCatalogComponent} from "./product-catalog/product-catalog.component";
import {RouterModule} from "@angular/router";


@NgModule({
  declarations: [
    ProductComponent,
    ProductCatalogComponent
  ],
  imports: [
    CommonModule,
    ProductsRoutingModule,
    SharedModule
  ],
  exports: [
    ProductsRoutingModule,
    RouterModule
  ]
})
export class ProductsModule { }
