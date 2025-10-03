import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ProductCardComponent} from "./components/product-card/product-card.component";
import {WatchOutPopupComponent} from "./components/watch-out-popup/watch-out-popup.component";
import {RouterModule} from "@angular/router";

@NgModule({
  declarations: [
    ProductCardComponent,
    WatchOutPopupComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    ProductCardComponent,
    WatchOutPopupComponent
  ]
})
export class SharedModule {
}
