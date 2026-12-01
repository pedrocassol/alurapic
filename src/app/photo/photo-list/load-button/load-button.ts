import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'ap-load-button',
  styleUrl: './load-button.css',
  templateUrl: './load-button.html',
})

export class LoadButton {

  @Input() hasMore: boolean = false;

}
