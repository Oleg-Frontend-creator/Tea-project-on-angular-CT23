import {Component, Input} from '@angular/core';

@Component({
  selector: 'watch-out-popup',
  templateUrl: './watch-out-popup.component.html',
  styleUrls: ['./watch-out-popup.component.scss']
})
export class WatchOutPopupComponent {
  constructor() {
  }

  @Input() isShowModal = false;

  open(): void {
    this.isShowModal = true;
  }

  close(): void {
    this.isShowModal = false;
  }
}
