import { Component, Input, OnInit } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { PhotoComment } from '../../photo-comment';
import { PhotoService } from '../../photo.service';
import { RouterLink } from '@angular/router';
import { AsyncPipe, DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VMessage } from '../../../shared/components/vmessage/vmessage';
import { tap } from 'rxjs/operators';

@Component({
  selector: 'ap-photo-comments',
  templateUrl: './photo-comments.html',
  imports: [RouterLink, AsyncPipe, DatePipe, ReactiveFormsModule, VMessage],
  styleUrls: ['./photo-comments.css'],
})
export class PhotoComments implements OnInit {
  @Input() photoId!: number;
  commentForm!: FormGroup;

  comments$!: Observable<PhotoComment[]>;

  constructor(
    private photoService: PhotoService,
    private formBuilder: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.comments$ = this.photoService.getComments(this.photoId);
    this.commentForm = this.formBuilder.group({
      comment: ['', Validators.maxLength(300)],
    });
  }

  save(): void {

    const comment = this.commentForm.get('comment')?.value as string;

    this.comments$ = this.photoService.addComment(this.photoId, comment).pipe(
      switchMap(() => this.photoService.getComments(this.photoId)),
      tap(() => {
        this.commentForm.reset();
      }),
    );
  }
}
