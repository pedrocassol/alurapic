import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VMessage } from '../../shared/components/vmessage/vmessage';
import { PhotoService } from '../photo.service';
import { Router, RouterLink } from '@angular/router';
import { PhotoComponent } from '../photo.component';
import { ImmediateClick } from '../../shared/directives/immediate-click/immediate.click';
import { AlertService } from '../../shared/components/alert/alert.service';
import { UserService } from '../../core/user/user.service';
import { HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';
import { finalize } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule, VMessage, PhotoComponent, ImmediateClick, RouterLink],
  selector: 'app-photo-form',
  styleUrl: './photo-form.css',
  templateUrl: './photo-form.html',
})
export class PhotoForm implements OnInit {
  photoForm!: FormGroup;
  file!: File;
  preview!: string;
  percentDone = 0;

  constructor(
    private formBuilder: FormBuilder,
    private photoService: PhotoService,
    private router: Router,
    private alertService: AlertService,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    this.photoForm = this.formBuilder.group({
      file: ['', Validators.required],
      description: ['', Validators.maxLength(300)],
      allowComments: [true],
    });
  }

  upload() {
    const description = this.photoForm.get('description')?.value;
    const allowComments = this.photoForm.get('allowComments')?.value;

    this.photoService
      .upload(description, allowComments, this.file)
      .pipe(
        finalize(() => {
          this.router.navigate(['/user', this.userService.getUserName()]);
        }),
      )
      .subscribe({
        next: (event: HttpEvent<any>) => {
          if (event.type === HttpEventType.UploadProgress) {
            if (event.total) {
              this.percentDone = Math.round((100 * event.loaded) / event.total);
            }
          } else if (event instanceof HttpResponse) {
            this.alertService.success('Upload complete', true);
          }
        },
        error: (error) => {
          console.log(error);
          this.alertService.danger('Upload error!', true);
        },
      });
  }

  handleFile(file: File) {
    this.file = file;
    const reader = new FileReader();
    reader.onloadend = (event: any) => (this.preview = event.target.result);
    reader.readAsDataURL(file);
  }
}
