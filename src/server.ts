import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import { Injectable } from '@angular/core';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);

@Injectable({
  providedIn: 'root'
})
export class ExchangeService {
  // Simulación de Tabla Tasa_Cambio
  public rates: { [key: string]: number } = {
    'USD_VES': 36.50,
    'VES_USD': 0.027,
    'USD_EUR': 0.92,
    'EUR_USD': 1.09
  };

  // Simulación de Tabla Billetera / Saldo
  public wallet: { [key: string]: number } = {
    'USD': 100.00,
    'VES': 500.00,
    'EUR': 50.00
  };

  // Historial de Transacciones (Paso 18)
  public transactions: any[] = [];

  getWalletBalance() {
    return this.wallet;
  }

  getExchangeRate(from: string, to: string): number {
    if (from === to) return 1;
    return this.rates[`${from}_${to}`] || 0;
  }

  executeExchange(from: string, to: string, amountFrom: number, amountTo: number): boolean {
    // Paso 17: Validar fondos disponibles
    if (this.wallet[from] >= amountFrom) {
      // Paso 21: Debitar y acreditar monedas
      this.wallet[from] -= amountFrom;
      this.wallet[to] += amountTo;

      // Guardar en historial
      this.transactions.push({
        id: Math.floor(100000 + Math.random() * 900000),
        from,
        to,
        amountFrom,
        amountTo,
        date: new Date()
      });
      return true;
    }
    return false;
  }

  getLatestTransaction() {
    return this.transactions[this.transactions.length - 1];
  }
}