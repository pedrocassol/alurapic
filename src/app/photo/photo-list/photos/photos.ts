import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { PhotoComponent } from '../../photo.component';
import { Photo } from '../../photo';
import { CardComponent } from '../../../shared/components/card/card';
import { DarkOnHover } from '../../../shared/directives/darken-on-hover/darken-on-hover';
import { RouterLink } from '@angular/router';

@Component({
  imports: [PhotoComponent, CardComponent, DarkOnHover, RouterLink],
  selector: 'ap-photos',
  styleUrl: './photos.css',
  templateUrl: './photos.html',
})
export class Photos implements OnChanges {
  @Input() photos: Photo[] = [];
  rows: Photo[][] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['photos']) {
      this.rows = this.groupColumns(this.photos);
    }
  }

  groupColumns(photos: Photo[]): Photo[][] {
    const newRows: Photo[][] = [];

    for (let index = 0; index < photos.length; index += 3) {
      newRows.push(photos.slice(index, index + 3));
    }

    return newRows;
  }
}
