import { Routes } from '@angular/router';

import { DashboardComponent } from '../../pages/dashboard/dashboard.component';
import { UserComponent } from '../../pages/user/user.component';
import { NotificationsComponent } from '../../pages/notifications/notifications.component';

import {CalculatorComponent} from "../../pages/calculator/calculator.component";
import {
  FormulaireMathematiquesComponent
} from "../../pages/calculator/section/formulaire-mathematiques/formulaire-mathematiques.component";
import {SkillsassessmentComponent} from "../../pages/skillsassessment/skillsassessment.component";
import {ForumComponent} from "../../pages/forum/forum.component";
import {ChatComponent} from "../../pages/support/chat/chat.component";
import {ContactUsComponent} from "../../pages/support/contact-us/contact-us.component";
import {FaqComponent} from "../../pages/support/faq/faq.component";

export const AdminLayoutRoutes: Routes = [
    { path: 'dashboard',      component: DashboardComponent },
    { path: 'user',           component: UserComponent },
    { path: 'notifications',  component: NotificationsComponent },
  { path: 'calculator',        component: CalculatorComponent },
  { path: 'formulaire-mathematiques',        component: FormulaireMathematiquesComponent },
  { path: 'skills',        component: SkillsassessmentComponent },
  { path: 'forum',        component:  ForumComponent},
  { path: 'support/faq', component: FaqComponent },
  { path: 'support/contact-us', component: ContactUsComponent },
  { path: 'support/chat', component: ChatComponent },




];
