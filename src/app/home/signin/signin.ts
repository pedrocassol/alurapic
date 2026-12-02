import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VMessage } from '../../shared/components/vmessage/vmessage';
import { Auth } from '../../core/auth';

@Component({
  templateUrl: './signin.html',
  imports: [ReactiveFormsModule, VMessage],
})
export class Signin implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private authService: Auth
  ) {}

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      userName: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  login(){
    const userName = this.loginForm.controls['userName'].value;
    const password = this.loginForm.controls['password'].value;

    this.authService.authenticate(userName, password).subscribe({
      next: () => console.log('Successfully logged in.'),
      error: (error) => {
        console.log(error);
        this.loginForm.reset();
        alert('FInvalid user name or password.');
      },
    });
  }
}
