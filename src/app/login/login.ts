import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginPage {
  isLoginMode: boolean = true;
  username: string = '';
  password: string = '';

  // Controladores para la alerta flotante personalizada (Toast)
  toastMessage: string = '';
  toastVisible: boolean = false;
  private toastTimeout: any;

  constructor(private router: Router) {}

  segmentChanged(mode: 'login' | 'register') {
    this.isLoginMode = mode === 'login';
  }

  async onSubmit() {
    if (!this.username || !this.password) {
      this.presentToast('Por favor, complete todos los campos.');
      return;
    }

    if (this.isLoginMode) {
      this.presentToast('¡Conexión establecida! Redirigiendo...');
      setTimeout(() => {
        this.router.navigate(['/dashboard']);
      }, 1000);
    } else {
      this.presentToast('Registro exitoso. Ya puede iniciar sesión.');
      this.isLoginMode = true;
      this.username = '';
      this.password = '';
    }
  }

  presentToast(message: string) {
    this.toastMessage = message;
    this.toastVisible = true;

    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }

    this.toastTimeout = setTimeout(() => {
      this.toastVisible = false;
    }, 3000);
  }
}