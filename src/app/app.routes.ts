import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [

  // PUBLIC ROUTES
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component')
        .then(m => m.HomeComponent)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component')
        .then(m => m.LoginComponent)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.component')
        .then(m => m.RegisterComponent)
  },

  // FIELD ROUTES
  {
    path: 'fields',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/fields/field-list/field-list.component')
        .then(m => m.FieldListComponent)
  },

  {
    path: 'fields/new',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./pages/fields/field-form/field-form.component')
        .then(m => m.FieldFormComponent)
  },

  {
    path: 'fields/edit/:id',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./pages/fields/field-form/field-form.component')
        .then(m => m.FieldFormComponent)
  },

  // BOOKING ROUTES
  {
    path: 'bookings/new',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/bookings/booking-form/booking-form.component')
        .then(m => m.BookingFormComponent)
  },

  {
    path: 'bookings/view',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/bookings/booking-view/booking-view.component')
        .then(m => m.BookingViewComponent)
  },

  // PROFILE ROUTE
  // {
  //   path: 'profile',
  //   canActivate: [authGuard],
  //   loadComponent: () =>
  //     import('./pages/profile/profile.component')
  //       .then(m => m.ProfileComponent)
  // },

  // ADMIN ROUTES
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadComponent: () =>
      import('./pages/admin/user-management/user-management.component')
        .then(m => m.UserManagementComponent)
  },

  // FALLBACK ROUTES
  {
    path: '**',
    redirectTo: ''
  }
];