import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExchangeService } from '../services/exchange.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardPage implements OnInit {
  walletBalances: { [key: string]: number } = {};
  
  // Variables del formulario de cambio
  currencyFrom: string = 'USD';
  currencyTo: string = 'VES';
  amountFrom: number = 0;
  amountTo: number = 0;
  currentRate: number = 0;

  // Lógica de diálogos/alertas personalizados
  alertVisible: boolean = false;
  alertHeader: string = '';
  alertMessage: string = '';

  constructor(
    private exchangeService: ExchangeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.refreshWallet();
    this.updateRate();
  }

  // Angular 17+ lifecycle hook alternativo a ionViewWillEnter
  refreshWallet() {
    this.walletBalances = this.exchangeService.getWalletBalance();
  }

  updateRate() {
    this.currentRate = this.exchangeService.getExchangeRate(this.currencyFrom, this.currencyTo);
    this.calculateConversion();
  }

  calculateConversion() {
    this.amountTo = Number((this.amountFrom * this.currentRate).toFixed(2));
  }

  async onConfirmExchange() {
    if (this.amountFrom <= 0) {
      this.presentAlert('Operación Inválida', 'Por favor, ingrese un monto a entregar mayor a cero.');
      return;
    }

    if (this.currencyFrom === this.currencyTo) {
      this.presentAlert('Monedas Iguales', 'Por favor, seleccione monedas de origen y destino diferentes.');
      return;
    }

    // Procesar intercambio simulado en el servicio
    const success = this.exchangeService.executeExchange(
      this.currencyFrom, 
      this.currencyTo, 
      this.amountFrom, 
      this.amountTo
    );

    if (success) {
      this.router.navigate(['/success']);
    } else {
      this.presentAlert('Fondos Insuficientes', `No tienes suficiente saldo de ${this.currencyFrom} para completar esta operación.`);
    }
  }

  presentAlert(header: string, message: string) {
    this.alertHeader = header;
    this.alertMessage = message;
    this.alertVisible = true;
  }

  closeAlert() {
    this.alertVisible = false;
  }
}
