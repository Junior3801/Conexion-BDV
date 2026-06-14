import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ExchangeService } from '../services/exchange.service';

@Component({
  selector: 'app-success',
  standalone: true,
  imports: [CommonModule],

  templateUrl: './success.html',
  styleUrl: './success.css',
})
export class SuccessPage implements OnInit {
  transaction: any = null;

  constructor(private exchangeService: ExchangeService, private router: Router) {}

  ngOnInit() {
    // Captura el último registro guardado en el servicio
    this.transaction = this.exchangeService.getLatestTransaction();
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}
