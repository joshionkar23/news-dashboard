import { Component, OnInit, OnDestroy } from '@angular/core';
import { interval, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

/**
 * FIXED: uses a destroy$ Subject with takeUntil to cleanly unsubscribe.
 * When the component is destroyed, destroy$.next() completes the observable
 * and the interval subscription is properly cleaned up.
 */
@Component({
  selector: 'app-fixed-counter',
  template: `
    <div class="counter-widget fix">
      <span class="label">Fixed counter:</span>
      <strong>{{ count }}</strong>
      <span class="pill good">takeUntil</span>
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
    .fix { background: #e8f5e9; }
    .label { color: #555; }
    strong { font-size: 1.25rem; min-width: 40px; font-variant-numeric: tabular-nums; }
    .pill {
      font-size: .7rem;
      font-weight: 600;
      border-radius: 99px;
      padding: 2px 8px;
    }
    .good { background: #a5d6a7; color: #1b5e20; }
  `],
})
export class FixedCounterComponent implements OnInit, OnDestroy {
  count = 0;
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    interval(500)
      .pipe(takeUntil(this.destroy$)) // automatically unsubscribes on destroy
      .subscribe(() => this.count++);
  }

  ngOnDestroy(): void {
    this.destroy$.next();   // triggers unsubscription
    this.destroy$.complete();
  }
}
