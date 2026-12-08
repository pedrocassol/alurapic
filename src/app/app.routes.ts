import { Routes } from '@angular/router';
import { PhotoList } from './photo/photo-list/photo-list';
import { PhotoForm } from './photo/photo-form/photo-form';
import { NotFound } from './errors/not-found/not-found';
import { PhotoListResolver } from './photo/photo-list/photo-list.resolver';
import { Signin } from './home/signin/signin';
import { LoginGuard } from './core/auth/login.guard';
import { Signup } from './home/signup/signup';
import { HomeComponent } from './home/home';
import { AuthGuard } from './core/auth/auth.guard';
import { PhotoDetails } from './photo/photo-details/photo-details';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    canActivate: [LoginGuard],
    children: [
      { path: '', component: Signin },
      { path: 'signup', component: Signup },
    ],
  },
  { path: 'user/:userName', component: PhotoList, resolve: { photos: PhotoListResolver } },
  { path: 'p/add', component: PhotoForm, canActivate: [AuthGuard] },
  { path: 'p/:photoId', component: PhotoDetails },
  { path: 'not-found', component: NotFound },
  { path: '**', redirectTo: 'not-found' },
];
