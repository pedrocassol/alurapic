import { Component, OnInit, signal } from '@angular/core';
import { Photo } from '../photo';
import { ActivatedRoute } from '@angular/router';
import { Photos } from './photos/photos';
import { LoadButton } from './load-button/load-button';
import { PhotoService } from '../photo.service';
import { SearchComponent } from './search/search';

@Component({
  imports: [Photos, LoadButton, SearchComponent],
  selector: 'app-photo-list',
  styleUrl: './photo-list.css',
  templateUrl: './photo-list.html',
})
export class PhotoList implements OnInit {
  photos = signal<Photo[]>([]);
  filter: string = '';
  hasMore = true;
  currentPage: number = 1;
  userName: string = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private photoService: PhotoService,
  ) {}

  ngOnInit(): void {
    this.userName = this.activatedRoute.snapshot.paramMap.get('userName') ?? '';
    this.photos.set(this.activatedRoute.snapshot.data['photos']);
  }

  get filteredPhotos(): Photo[] {
    return this.photos().filter((photo) =>
      photo.description.toLowerCase().includes(this.filter.toLowerCase()),
    );
  }

  load() {
    this.photoService
      .listFromUserPaginated(this.userName, ++this.currentPage)
      .subscribe((photos) => {
        this.filter = '';
        this.photos.update((currentPhotos) => [...currentPhotos, ...photos]);
        if (!photos.length) this.hasMore = false;
      });
  }

  protected readonly event = event;
}
