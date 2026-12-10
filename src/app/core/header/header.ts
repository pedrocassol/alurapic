import { Component } from '@angular/core';
import { UserService } from '../user/user.service';
import { Observable } from 'rxjs';
import { User } from '../user/user';
import { AsyncPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AlertComponent } from '../../shared/components/alert/alert.component';
import { Loading } from '../../shared/components/loading/loading';

@Component({
  selector: 'ap-header',
  templateUrl: './header.html',
  imports: [AsyncPipe, RouterLink, AlertComponent, Loading],
})
export class Header {
  user$: Observable<User | null>;

  constructor(
    private userService: UserService,
    private router: Router,
  ) {
    this.user$ = userService.getUser();
  }

  logout() {
    this.userService.logout();
    this.router.navigate(['']);
  }
}
