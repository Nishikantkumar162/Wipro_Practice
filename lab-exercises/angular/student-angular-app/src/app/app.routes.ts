import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component';
import { StudentListComponent } from './components/student-list.component';
import { StudentDetailComponent } from './components/student-detail.component';
import { RegistrationComponent } from './components/registration.component';
import { DashboardComponent } from './components/dashboard.component';
import { StudentProfileComponent } from './components/student-profile.component';
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'students', component: StudentListComponent },
  { path: 'students/:id', component: StudentDetailComponent },
  { path: 'add-student', component: RegistrationComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'profile', component: StudentProfileComponent },
  { path: '**', redirectTo: 'home' },
];
