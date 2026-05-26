import { Routes } from '@angular/router';
import { LoginSignupComponent } from './LoginPage/login-signup-component/login-signup-component';
import { DoctorPage } from './doctorPortal/doctor-page/doctor-page';
import { PatientPortal } from './patientPage/patient-portal/patient-portal';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: LoginSignupComponent },
  {
    path: 'doctor-page',
    loadComponent: () =>
      import('./doctorPortal/doctor-page/doctor-page').then(m => m.DoctorPage),
    canActivate: [authGuard],
    data: { roles: ['Doctor'] },
  },
  {
    path: 'patient-page',
     loadComponent: () =>
      import('./patientPage/patient-portal/patient-portal').then(m => m.PatientPortal),
    canActivate: [authGuard],
    data: { roles: ['Patient'] },
  },
];

