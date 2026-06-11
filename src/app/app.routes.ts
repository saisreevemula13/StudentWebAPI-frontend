import { Routes } from '@angular/router';
import { StudentListComponent } from './features/students/student-list/student-list.component';
import { StudentFormComponent } from './features/students/student-form/student-form.component';
import { LoginComponent } from './features/auth/login/login.component';

export const routes: Routes = [

  {
    path:'',
    redirectTo:'login',
    pathMatch:'full'
  },

  {
    path:'login',
    component: LoginComponent
  },

  {
    path:'students',
    component: StudentListComponent
  },

  {
    path:'students/add',
    component: StudentFormComponent
  },

  {
    path:'students/edit/:id',
    component: StudentFormComponent
  }
];