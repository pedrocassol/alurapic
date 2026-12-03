import { Routes } from '@angular/router';
import { PhotoList } from './photo/photo-list/photo-list';
import { PhotoForm } from './photo/photo-form/photo-form';
import { NotFound } from './errors/not-found/not-found';
import { PhotoListResolver } from './photo/photo-list/photo-list.resolver';
import { Signin } from './home/signin/signin';
import { AuthGuard } from './core/auth/auth.guard';
import { Signup } from './home/signup/signup';

export const routes: Routes = [
  { path: '', component: Signin, canActivate: [AuthGuard] },
  { path: 'signup', component: Signup },
  { path: 'user/:userName', component: PhotoList, resolve: { photos: PhotoListResolver } },
  { path: 'p/add', component: PhotoForm },
  { path: '**', component: NotFound },
];
