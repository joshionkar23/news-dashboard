import { Component, OnInit, OnDestroy } from '@angular/core';
import { interval } from 'rxjs';

/**
 * LEAKY: subscribes to an interval but never unsubscribes.
 * Every time this component is mounted and destroyed, a new subscription
 * is left running in the background — classic memory leak.
 */
@Component({
  selector: 'app-leaky-counter',
  template: `
    <div class="counter-widget leak">
      <span class="label">Leaky counter:</span>
      <strong>{{ count }}</strong>
      <span class="pill bad">No cleanup</span>
    </div>
  `,
  styles: [`
    .counter-widget {
      padding: .75rem 1rem;
      border-radius: 6px;
      display: flex;
      align-items: center;
      gap: .75rem;
      font-size: .9rem;
    }
    .leak { background: #ffebee; }
    .label { color: #555; }
    strong { font-size: 1.25rem; min-width: 40px; font-variant-numeric: tabular-nums; }
    .pill {
      font-size: .7rem;
      font-weight: 600;
      border-radius: 99px;
      padding: 2px 8px;
    }
    .bad { background: #ef9a9a; color: #b71c1c; }
  `],
})
export class LeakyCounterComponent implements OnInit, OnDestroy {
  count = 0;

  ngOnInit(): void {
    // BUG: subscription is never stored and never unsubscribed
    interval(500).subscribe(() => this.count++);
  }

  ngOnDestroy(): void {
    // Intentionally empty to demonstrate the leak
    // The interval keeps firing even after this component is destroyed
  }
}
