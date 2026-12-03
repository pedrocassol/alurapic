import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { VMessage } from '../../shared/components/vmessage/vmessage';
import { lowerCase } from '../../shared/validators/lower-case';

@Component({
  templateUrl: './signup.html',
  imports: [ReactiveFormsModule, RouterLink, VMessage],
})
export class Signup implements OnInit {
  registerForm!: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.registerForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],

      fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(40)]],

      userName: [
        '',
        [
          Validators.required,
          lowerCase,
          Validators.minLength(2),
          Validators.maxLength(30),
        ],
      ],

      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(14)]],
    });
  }
}
