import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Photo } from '../photo';
import { ActivatedRoute } from '@angular/router';
import { Photos } from './photos/photos';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

@Component({
  imports: [Photos],
  selector: 'app-photo-list',
  styleUrl: './photo-list.css',
  templateUrl: './photo-list.html',
})
export class PhotoList implements OnInit, OnDestroy {
  photos = signal<Photo[]>([]);
  filter: string = '';
  debounce: Subject<string> = new Subject<string>();

  constructor(private activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.photos.set(this.activatedRoute.snapshot.data['photos']);
    this.debounce.pipe(debounceTime(300)).subscribe((filter) => (this.filter = filter));
  }

  ngOnDestroy(): void {
    this.debounce.unsubscribe();
  }

  get filteredPhotos(): Photo[] {
    return this.photos().filter((photo) =>
      photo.description.toLowerCase().includes(this.filter.toLowerCase()),
    );
  }
}
