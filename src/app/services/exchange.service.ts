import { Injectable } from '@angular/core';

export interface Transaction {
  id: string;
  from: string;
  to: string;
  amountFrom: number;
  amountTo: number;
  date: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ExchangeService {
  // Inicialización de balances para la simulación
  private balances: { [key: string]: number } = {
    USD: 850.50,
    VES: 15400.00,
    EUR: 620.00
  };

  private transactions: Transaction[] = [];

  // Cotizaciones base respecto al USD
  // 1 USD = 36.50 VES
  // 1 EUR = 1.09 USD -> 1 EUR = 39.78 VES
  private readonly rates: { [key: string]: { [key: string]: number } } = {
    USD: {
      USD: 1.0,
      VES: 36.50,
      EUR: 0.92
    },
    VES: {
      USD: 1 / 36.50,
      VES: 1.0,
      EUR: 1 / 39.78
    },
    EUR: {
      USD: 1.09,
      VES: 39.78,
      EUR: 1.0
    }
  };

  getWalletBalance(): { [key: string]: number } {
    return { ...this.balances };
  }

  getExchangeRate(from: string, to: string): number {
    if (this.rates[from] && this.rates[from][to]) {
      return Number(this.rates[from][to].toFixed(6));
    }
    return 1.0;
  }

  executeExchange(from: string, to: string, amountFrom: number, amountTo: number): boolean {
    const balanceFrom = this.balances[from] || 0;
    
    if (balanceFrom < amountFrom) {
      return false; // Fondos insuficientes
    }

    // Actualizar saldos simulados con precisión de dos decimales
    this.balances[from] = Number((balanceFrom - amountFrom).toFixed(2));
    this.balances[to] = Number(((this.balances[to] || 0) + amountTo).toFixed(2));

    // Crear y registrar transacción
    const newTransaction: Transaction = {
      id: Math.floor(Math.random() * 900000 + 100000).toString(),
      from,
      to,
      amountFrom,
      amountTo,
      date: new Date()
    };

    this.transactions.push(newTransaction);
    return true;
  }

  getLatestTransaction(): Transaction | null {
    if (this.transactions.length === 0) {
      return null;
    }
    return { ...this.transactions[this.transactions.length - 1] };
  }
}
