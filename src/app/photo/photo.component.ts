import { Component, Input } from '@angular/core';

@Component({
  selector: 'ap-photo',
  standalone: true,
  templateUrl: './photo.component.html',
})
export class PhotoComponent {
  @Input() description = '';
  @Input() url = '';
}
