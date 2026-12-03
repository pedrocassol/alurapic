import { Injectable } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, map } from 'rxjs';
import { SignUpService } from './signup.service';

@Injectable({ providedIn: 'root' })
export class UserNotTakenValidatorService {
  constructor(private signUpService: SignUpService) {}

  checkUserNameTaken(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      return this.signUpService.checkUsernameTaken(control.value).pipe(
        map((userNameTaken: boolean) => {
          return userNameTaken ? { userNameTaken: true } : null;
        }),
      );
    };
  }
}
