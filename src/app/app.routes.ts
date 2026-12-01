import { Routes } from '@angular/router';
import { PhotoList } from './photo/photo-list/photo-list';
import { PhotoForm } from './photo/photo-form/photo-form';
import { NotFound } from './errors/not-found/not-found';

export const routes: Routes = [
  { path: 'user/:userName', component: PhotoList },
  { path: 'p/add', component: PhotoForm },
  { path: '**', component: NotFound }
];
