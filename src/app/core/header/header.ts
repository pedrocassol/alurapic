import { Component } from '@angular/core';
import { UserService } from '../user/user.service';
import { Observable } from 'rxjs';
import { User } from '../user/user';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'ap-header',
  templateUrl: './header.html',
  imports: [AsyncPipe],
})
export class Header {
  user$: Observable<User | null>;

  constructor(userService: UserService) {
    this.user$ = userService.getUser();
  }
}
