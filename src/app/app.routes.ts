import { Routes } from '@angular/router';
import { Students } from './students/students';
import { Savedstudents} from './savedstudents/savedstudents';
export const routes: Routes = [
  { path: '', component: Students },
  { path: 'savedstudents', component: Savedstudents},
  { path: 'edit/:id', component: Students },
  { path: '**', redirectTo: '' }
];