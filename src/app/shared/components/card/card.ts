import { Component, Input } from '@angular/core';

@Component({
  selector: 'ap-card',
  templateUrl: './card.html',
})
export class CardComponent {

  @Input() title: string = ''
}
