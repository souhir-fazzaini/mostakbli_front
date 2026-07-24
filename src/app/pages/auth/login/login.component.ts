import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';import { NgForm } from '@angular/forms';
import {AuthService} from "../../../shared/AuthService"; // IMPORTANT: Ajoutez cet import

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  isLoading = false;
  errorMessage = '';
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  // ✅ CORRECTION: Ajoutez le paramètre loginForm: NgForm
  onSubmit(loginForm: NgForm) {
    // Vérifier si le formulaire est invalide
    if (loginForm.invalid) {
      // Marquer tous les champs comme touchés
      Object.keys(loginForm.controls).forEach(key => {
        loginForm.controls[key].markAsTouched();
      });
      this.errorMessage = 'Veuillez remplir correctement tous les champs.';
      return;
    }

    // Éviter les soumissions multiples
    if (this.isLoading) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const { email, password } = loginForm.value;
    console.log("📧 Email:", email);
    console.log("🔑 Password:", password);

    this.authService.login(email, password).subscribe({
      next: (response) => {
        this.isLoading = false;
        console.log('✅ Connexion réussie', response);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.isLoading = false;
        console.error('❌ Erreur de connexion:', error);
        this.handleLoginError(error);
      }
    });
  }

  private handleLoginError(error: any) {
    if (error.status === 0) {
      this.errorMessage = '🚫 Impossible de se connecter au serveur. Vérifiez votre connexion.';
    } else if (error.status === 401 || error.status === 403) {
      this.errorMessage = '🔑 Email ou mot de passe incorrect.';
    } else if (error.status === 404) {
      this.errorMessage = '📧 Compte non trouvé.';
    } else {
      this.errorMessage = '⚠️ Une erreur est survenue. Veuillez réessayer.';
    }
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
}
