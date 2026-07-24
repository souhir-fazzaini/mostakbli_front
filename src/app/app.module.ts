import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ToastrModule } from "ngx-toastr";
import { SidebarModule } from './sidebar/sidebar.module';
import { FooterModule } from './shared/footer/footer.module';
import { NavbarModule} from './shared/navbar/navbar.module';
import { AppComponent } from './app.component';
import { AppRoutes } from './app.routing';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { CalculatorComponent } from './pages/calculator/calculator.component';
import { SectionComponent } from './pages/calculator/section/section.component';
import { FormulaireMathematiquesComponent } from './pages/calculator/section/formulaire-mathematiques/formulaire-mathematiques.component';
import { SkillsassessmentComponent } from './pages/skillsassessment/skillsassessment.component';
import { TestComponent } from './pages/skillsassessment/test/test.component';
import { FormsModule, ReactiveFormsModule } from "@angular/forms"; // AJOUTEZ ReactiveFormsModule
import { ForumComponent } from './pages/forum/forum.component';
import { VideosComponent } from './pages/forum/videos/videos.component';
import { DiscussionComponent } from './pages/forum/discussion/discussion.component';
import { ChatbotComponent } from './pages/forum/chatbot/chatbot.component';
import { DialogflowService } from "./dialogflow.service";
import { HttpClientModule } from "@angular/common/http";
import { FaqComponent } from './pages/support/faq/faq.component';
import { ContactUsComponent } from './pages/support/contact-us/contact-us.component';
import { ChatComponent } from './pages/support/chat/chat.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { InscriptionComponent } from './pages/auth/inscription/inscription.component';
import {AuthService} from "./shared/AuthService";
import { TestOrientationComponent } from './test-orientation/test-orientation.component';

@NgModule({
  declarations: [
    AppComponent,
    AdminLayoutComponent,
    CalculatorComponent,
    SectionComponent,
    FormulaireMathematiquesComponent,
    SkillsassessmentComponent,
    TestComponent,
    ForumComponent,
    VideosComponent,
    DiscussionComponent,
    ChatbotComponent,
    FaqComponent,
    ContactUsComponent,
    ChatComponent,
    LoginComponent,
    InscriptionComponent,
    TestOrientationComponent,
  ],
  imports: [
    BrowserAnimationsModule,
    RouterModule.forRoot(AppRoutes, { useHash: true }),
    SidebarModule,
    NavbarModule,
    ToastrModule.forRoot(),
    FooterModule,
    FormsModule,
    ReactiveFormsModule, // AJOUTEZ CECI
    HttpClientModule
  ],
  providers: [
    DialogflowService,
    AuthService // AJOUTEZ AuthService ICI
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
