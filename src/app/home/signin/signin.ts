import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VMessage } from '../../shared/components/vmessage/vmessage';
import { Auth } from '../../core/auth/auth';
import { PlatformDetectorService } from '../../core/platform/platform-detector.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  templateUrl: './signin.html',
  imports: [ReactiveFormsModule, VMessage, RouterLink],
})
export class Signin implements OnInit, AfterViewInit {
  loginForm!: FormGroup;
  @ViewChild('userNameInput') userNameInput!: ElementRef<HTMLInputElement>;

  constructor(
    private formBuilder: FormBuilder,
    private authService: Auth,
    private platformDetectorService: PlatformDetectorService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      userName: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  ngAfterViewInit(): void {
    this.platformDetectorService.isPlatformBrowser() && this.userNameInput.nativeElement.focus();
  }

  login() {
    const userName = this.loginForm.controls['userName'].value;
    const password = this.loginForm.controls['password'].value;

    this.authService.authenticate(userName, password).subscribe({
      next: () => {
        this.router.navigate(['/user', userName]);
      },
      error: (error) => {
        console.log(error);
        this.loginForm.reset();
        this.platformDetectorService.isPlatformBrowser() &&
          this.userNameInput.nativeElement.focus();
        alert('Invalid user name or password.');
      },
    });
  }
}
