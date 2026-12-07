import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VMessage } from '../../shared/components/vmessage/vmessage';
import { PhotoService } from '../photo.service';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, VMessage],
  selector: 'app-photo-form',
  styleUrl: './photo-form.css',
  templateUrl: './photo-form.html',
})
export class PhotoForm implements OnInit {
  photoForm!: FormGroup;
  file!: File;

  constructor(
    private formBuilder: FormBuilder,
    private photoService: PhotoService,
    private router: Router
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
}
