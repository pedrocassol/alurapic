import { Component, Input } from '@angular/core';

@Component({
  selector: 'ap-vmessage',
  templateUrl: './vmessage.html',
})
export class VMessage {
  @Input() text = '';
  @Input() color = 'danger';
}
