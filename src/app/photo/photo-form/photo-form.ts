import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VMessage } from '../../shared/components/vmessage/vmessage';
import { PhotoService } from '../photo.service';
import { Router } from '@angular/router';
import { PhotoComponent } from '../photo.component';
import { ImmediateClick } from '../../shared/directives/immediate-click/immediate.click';
import { AlertService } from '../../shared/components/alert/alert.service';
import { UserService } from '../../core/user/user.service';

@Component({
  imports: [ReactiveFormsModule, VMessage, PhotoComponent, ImmediateClick],
  selector: 'app-photo-form',
  styleUrl: './photo-form.css',
  templateUrl: './photo-form.html',
})
export class PhotoForm implements OnInit {
  photoForm!: FormGroup;
  file!: File;
  preview!: string;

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
      .subscribe(() => {
        this.alertService.success('Upload complete', true);
        this.router.navigate(['/user', this.userService.getUserName()]);
      });
  }

  handleFile(file: File) {
    this.file = file;
    const reader = new FileReader();
    reader.onloadend = (event: any) => (this.preview = event.target.result);
    reader.readAsDataURL(file);
  }
}
