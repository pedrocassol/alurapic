import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PhotoService } from '../photo.service';
import { Photo } from '../photo';
import { PhotoComponent } from '../photo.component';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { PhotoComments } from './photo-comments/photo-comments';
import { PhotoOwnerOnlyDirective } from './photo-owner-only/photo-owner-only.directive';
import { AlertService } from '../../shared/components/alert/alert.service';
import { UserService } from '../../core/user/user.service';
import { ShowIfLogged } from '../../shared/directives/show-if-logged/show-if-logged';

@Component({
  templateUrl: './photo-details.html',
  imports: [PhotoComponent, AsyncPipe, PhotoComments, PhotoOwnerOnlyDirective, ShowIfLogged],
  styleUrls: ['./photo-details.css'],
})
export class PhotoDetails implements OnInit {
  photo$!: Observable<Photo>;
  photoId!: number;

  constructor(
    private route: ActivatedRoute,
    private photoService: PhotoService,
    private router: Router,
    private alertService: AlertService,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    const photoId = this.route.snapshot.paramMap.get('photoId');

    if (photoId) {
      this.photoId = Number(photoId);
      this.photo$ = this.photoService.findById(this.photoId);
      this.photo$.subscribe({
        error: (error) => {
          console.log(error);
          this.router.navigate(['/not-found']);
        },
      });
    }
  }

  remove(): void {
    this.photoService.removePhoto(this.photoId).subscribe({
      next: () => {
        this.alertService.success('Photo has been removed', true);
        this.router.navigate(['/user', this.userService.getUserName()]);
      },
      error: () => {
        this.alertService.warning('Failed to remove photo', true);
      },
    });
  }

  like(photo: Photo) {
    this.photoService
      .like(photo.id)
      .subscribe(liked => {
        if (liked) {
          this.photo$ = this.photoService.findById(photo.id);
        }
      });
  }
}
