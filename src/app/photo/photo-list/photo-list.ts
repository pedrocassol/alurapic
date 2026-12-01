import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Photo } from '../photo';
import { ActivatedRoute } from '@angular/router';
import { Photos } from './photos/photos';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { LoadButton } from './load-button/load-button';
import { PhotoService } from '../photo.service';

@Component({
  imports: [Photos, LoadButton],
  selector: 'app-photo-list',
  styleUrl: './photo-list.css',
  templateUrl: './photo-list.html',
})
export class PhotoList implements OnInit, OnDestroy {
  photos = signal<Photo[]>([]);
  filter: string = '';
  debounce: Subject<string> = new Subject<string>();
  hasMore = true;
  currentPage: number = 1;
  userName: string = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private photoService: PhotoService
  ) {}

  ngOnInit(): void {
    this.userName = this.activatedRoute.snapshot.paramMap.get('userName') ?? '';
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

  load(){
    this.photoService
      .listFromUserPaginated(this.userName, ++this.currentPage)
      .subscribe(photos => {
          this.photos.update((currentPhotos) => [...currentPhotos, ...photos]);
        if(!photos.length) this.hasMore = false;
      }

      );
  }

}
