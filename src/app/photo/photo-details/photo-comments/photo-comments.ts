import { Component, Input, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { PhotoComment } from '../../photo-comment';
import { PhotoService } from '../../photo.service';
import { RouterLink } from '@angular/router';
import { AsyncPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'ap-photo-comments',
  templateUrl: './photo-comments.html',
  imports: [RouterLink, AsyncPipe, DatePipe],
})
export class PhotoComments implements OnInit {
  @Input() photoId!: number;
  comments$!: Observable<PhotoComment[]>;

  constructor(private photoService: PhotoService) {}

  ngOnInit(): void {
    this.comments$ = this.photoService.getComments(this.photoId);
  }
}
