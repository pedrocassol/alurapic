import { Component, OnInit, signal } from '@angular/core';
import { Photo } from '../photo';
import { PhotoService } from '../photo.service';
import { PhotoComponent } from '../photo.component';
import { ActivatedRoute } from '@angular/router';
import { Photos } from './photos/photos';

@Component({
  imports: [Photos],
  selector: 'app-photo-list',
  styleUrl: './photo-list.css',
  templateUrl: './photo-list.html',
})
export class PhotoList implements OnInit {
  photos = signal<Photo[]>([]);

  constructor(
    private photoService: PhotoService,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const userName = this.activatedRoute.snapshot.params['userName'];

    this.photoService.listFromUser(userName).subscribe({
      next: (photos) => this.photos.set(photos),
      error: (err) => console.log(err),
    });
  }
}
