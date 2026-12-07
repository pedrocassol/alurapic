import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { VMessage } from '../../shared/components/vmessage/vmessage';
import { lowerCase } from '../../shared/validators/lower-case';
import { NewUser } from './new-user';
import { SignUpService } from './signup.service';
import { UserNotTakenValidatorService } from './user-not-taken-validator.service';
import { PlatformDetectorService } from '../../core/platform/platform-detector.service';
import { userNamePassword } from './username-password.validator';

@Component({
  templateUrl: './signup.html',
  imports: [ReactiveFormsModule, RouterLink, VMessage],
})
export class Signup implements OnInit, AfterViewInit {
  registerForm!: FormGroup;
  @ViewChild('emailInput') emailInput!: ElementRef<HTMLInputElement>;

  constructor(
    private formBuilder: FormBuilder,
    private signUpService: SignUpService,
    private userNotTakenValidatorService: UserNotTakenValidatorService,
    private router: Router,
    private platformDetectorService: PlatformDetectorService,
  ) {}

  ngOnInit(): void {
    this.registerForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(40)]],
      userName: [
        '',
        [Validators.required, lowerCase, Validators.minLength(2), Validators.maxLength(30)],
        this.userNotTakenValidatorService.checkUserNameTaken(),
      ],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(14)]],
    }, {
      validators: userNamePassword
    });
  }

  ngAfterViewInit(): void {
    this.platformDetectorService.isPlatformBrowser() && this.emailInput.nativeElement.focus();
  }

  signUp() {
    if (this.registerForm.valid && !this.registerForm.pending) {
      const newUser = this.registerForm.getRawValue() as NewUser;

      this.signUpService.signup(newUser).subscribe({
        next: () => this.router.navigate(['']),
        error: (err) => console.log(err),
      });
    }
  }
}
