import { Component } from '@angular/core';
import { UserService } from '../user/user.service';
import { Observable } from 'rxjs';
import { User } from '../user/user';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'ap-header',
  templateUrl: './header.html',
  imports: [AsyncPipe],
})
export class Header {
  user$: Observable<User | null>;

  constructor(private userService: UserService, private router:Router) {
    this.user$ = userService.getUser();
  }

  logout(){
      this.userService.logout();
      this.router.navigate(['']);
  }

}
