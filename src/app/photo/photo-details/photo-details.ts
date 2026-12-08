import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PhotoService } from '../photo.service';
import { Photo } from '../photo';
import { PhotoComponent } from '../photo.component';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { PhotoComments } from './photo-comments/photo-comments';

@Component({
  templateUrl: './photo-details.html',
  imports: [PhotoComponent, AsyncPipe, PhotoComments],
  styleUrls: ['./photo-details.css'],
})
export class PhotoDetails implements OnInit {
  photo$!: Observable<Photo>;

  constructor(
    private route: ActivatedRoute,
    private photoService: PhotoService,
  ) {}

  ngOnInit(): void {
    const photoId = this.route.snapshot.paramMap.get('photoId');

    if (photoId) {
      this.photo$ = this.photoService.findById(photoId);
    }
  }
}
