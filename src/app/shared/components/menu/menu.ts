import { Component } from '@angular/core';

@Component({
  selector: 'ap-menu',
  templateUrl: './menu.html',
})
export class Menu {

  isShown = false;

  toggle(){
    this.isShown = !this.isShown;
  }
}
