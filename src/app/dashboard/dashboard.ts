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
  platformFeeRate: number = 0.02;

  // Lógica de diálogos/alertas personalizados
  alertVisible: boolean = false;
  alertHeader: string = '';
  alertMessage: string = '';
  confirmationVisible: boolean = false;
  reviewSummary: {
    currencyFrom: string;
    currencyTo: string;
    amountFrom: number;
    amountTo: number;
    commission: number;
    netAmountTo: number;
    rate: number;
  } | null = null;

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

  onConfirmExchange() {
    if (this.amountFrom <= 0) {
      this.presentAlert('Operación Inválida', 'Por favor, ingrese un monto a entregar mayor a cero.');
      return;
    }

    if (this.currencyFrom === this.currencyTo) {
      this.presentAlert('Monedas Iguales', 'Por favor, seleccione monedas de origen y destino diferentes.');
      return;
    }

    this.calculateConversion();
    const commission = Number((this.amountTo * this.platformFeeRate).toFixed(2));
    const netAmountTo = Number((this.amountTo - commission).toFixed(2));

    this.reviewSummary = {
      currencyFrom: this.currencyFrom,
      currencyTo: this.currencyTo,
      amountFrom: Number(this.amountFrom.toFixed(2)),
      amountTo: Number(this.amountTo.toFixed(2)),
      commission,
      netAmountTo,
      rate: this.currentRate,
    };
    this.confirmationVisible = true;
  }

  completeExchange() {
    if (!this.reviewSummary) {
      return;
    }

    const success = this.exchangeService.executeExchange(
      this.reviewSummary.currencyFrom,
      this.reviewSummary.currencyTo,
      this.reviewSummary.amountFrom,
      this.reviewSummary.netAmountTo
    );

    this.confirmationVisible = false;

    if (success) {
      this.router.navigate(['/success']);
    } else {
      this.presentAlert('Fondos Insuficientes', `No tienes suficiente saldo de ${this.reviewSummary.currencyFrom} para completar esta operación.`);
    }
  }

  closeConfirmation() {
    this.confirmationVisible = false;
    this.reviewSummary = null;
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
