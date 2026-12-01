import { Component, Input, OnInit } from '@angular/core';
import { PhotoComponent } from '../../photo.component';
import { Photo } from '../../photo';

@Component({
  imports: [PhotoComponent],
  selector: 'app-photos',
  styleUrl: './photos.css',
  templateUrl: './photos.html',
})
export class Photos {
  @Input() photos: Photo[] = [];
}
