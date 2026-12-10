import { Component, OnInit } from '@angular/core';
import { LoadingService } from './loading.service';
import { map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { LoadingInterceptor } from './loading.interceptor';

@Component({
  selector: 'ap-loading',
  templateUrl: './loading.html',
  imports: [AsyncPipe],
  styleUrls: ['./loading.css'],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: LoadingInterceptor,
    multi: true,
  }]
})
export class Loading implements OnInit {
  loading$!: Observable<string>;
  constructor(public loadingService: LoadingService) {}

  ngOnInit(): void {
    this.loading$ = this.loadingService
      .getLoading()
      .pipe(map((loadingType) => loadingType.valueOf()));
  }
}
