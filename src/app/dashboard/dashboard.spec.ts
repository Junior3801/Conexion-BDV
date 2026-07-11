import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardPage } from './dashboard';

describe('DashboardPage', () => {
  let component: DashboardPage;
  let fixture: ComponentFixture<DashboardPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardPage],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open a confirmation summary before executing the exchange', () => {
    component.amountFrom = 100;
    component.currencyFrom = 'USD';
    component.currencyTo = 'VES';
    component.amountTo = 3650;

    component.onConfirmExchange();

    expect(component.confirmationVisible).toBeTrue();
    expect(component.reviewSummary?.commission).toBe(2);
    expect(component.reviewSummary?.currencyTo).toBe('VES');
  });
});
