import { Routes } from '@angular/router';

import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import {LoginComponent} from "./pages/auth/login/login.component";
import {InscriptionComponent} from "./pages/auth/inscription/inscription.component";
import {DashboardComponent} from "./pages/dashboard/dashboard.component";
import {SectionComponent} from "./pages/calculator/section/section.component";
import {
  FormulaireMathematiquesComponent
} from "./pages/calculator/section/formulaire-mathematiques/formulaire-mathematiques.component";
import {TestOrientationComponent} from "./test-orientation/test-orientation.component";

export const AppRoutes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'register',
    component: InscriptionComponent
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'section',
    component: SectionComponent
  },
  {
    path: 'formulaire-mathematiques',
    component: FormulaireMathematiquesComponent
  },

  { path: 'test-orientation', component: TestOrientationComponent },

  {
    path: '',
    component: LoginComponent,
    children: [
        {
      path: '',
      loadChildren: () => import('./layouts/admin-layout/admin-layout.module').then(x => x.AdminLayoutModule)
  }]},
  {
    path: '**',
    redirectTo: 'dashboard'
  }

]
