import { ChangeDetectorRef, Component } from '@angular/core';

@Component({
  selector: 'ap-menu',
  templateUrl: './menu.html',
  styleUrls: ['./menu.css'],
})
export class Menu {

  isShown = false;

  constructor(private cdr: ChangeDetectorRef) {}

  toggle() {
    this.isShown = !this.isShown;
    this.cdr.markForCheck();
  }
}
