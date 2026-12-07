import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VMessage } from '../../shared/components/vmessage/vmessage';
import { PhotoService } from '../photo.service';
import { Router } from '@angular/router';
import { PhotoComponent } from '../photo.component';
import { ImmediateClick } from '../../shared/directives/immediate-click/immediate.click';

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
      .subscribe(() => this.router.navigate(['']));
  }

  handleFile(file: File) {
    this.file = file;
    const reader = new FileReader();
    reader.onloadend = (event: any) => (this.preview = event.target.result);
    reader.readAsDataURL(file);
  }
}
