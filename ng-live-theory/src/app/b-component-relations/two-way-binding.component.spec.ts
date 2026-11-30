// Wygenerowane z pomocą AI (prompt: część F → "Generowanie testów z AI"), przejrzane i uruchomione.
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { QuantityStepperComponent } from './two-way-binding.component';

// Host testowy – sprawdza [(value)] tak, jak używa go prawdziwy rodzic
@Component({
  imports: [QuantityStepperComponent],
  template: `<app-quantity-stepper [(value)]="quantity" [min]="min()" />`,
})
class HostComponent {
  readonly quantity = signal(3);
  readonly min = signal(0);
}

describe('QuantityStepperComponent', () => {
  async function setup() {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    const [minus, plus] = Array.from(el.querySelectorAll('button'));
    const value = () => el.querySelector('code')?.textContent?.trim();
    return { fixture, host: fixture.componentInstance, minus, plus, value };
  }

  it('shows the value from the parent', async () => {
    // Given / When
    const { value } = await setup();

    // Then
    expect(value()).toBe('3');
  });

  it('"+" increments and updates the parent signal (child → parent)', async () => {
    // Given
    const { fixture, host, plus, value } = await setup();

    // When
    plus.click();
    await fixture.whenStable();

    // Then
    expect(value()).toBe('4');
    expect(host.quantity()).toBe(4);
  });

  it('parent change is reflected in the child (parent → child)', async () => {
    // Given
    const { fixture, host, value } = await setup();

    // When
    host.quantity.set(10);
    await fixture.whenStable();

    // Then
    expect(value()).toBe('10');
  });

  it('does not go below min and disables "-" at min', async () => {
    // Given
    const { fixture, host, minus } = await setup();
    host.min.set(2);
    await fixture.whenStable();

    // When
    minus.click();
    await fixture.whenStable();
    minus.click();
    await fixture.whenStable();

    // Then
    expect(host.quantity()).toBe(2);
    expect(minus.disabled).toBe(true);
  });
});
