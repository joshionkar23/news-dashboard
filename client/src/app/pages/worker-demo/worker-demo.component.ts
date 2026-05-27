import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-worker-demo',
  templateUrl: './worker-demo.component.html',
  styleUrls: ['./worker-demo.component.scss'],
})
export class WorkerDemoComponent implements OnInit, OnDestroy {
  readonly DATA_SIZE = 50_000;

  counter = 0;
  mainThreadTime: number | null = null;
  workerTime: number | null = null;
  isRunningMain = false;
  isRunningWorker = false;
  workerSupported = false;

  private timerRef: ReturnType<typeof setInterval> | null = null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private zone: NgZone,
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.workerSupported = typeof Worker !== 'undefined';
      // Animate the counter to show UI is alive
      this.timerRef = setInterval(() => this.counter++, 50);
    }
  }

  private generateData(): number[] {
    return Array.from({ length: this.DATA_SIZE }, () => Math.random() * 1_000_000);
  }

  /** Sort on main thread — blocks the UI (counter freezes) */
  runMainThread(): void {
    this.isRunningMain = true;
    this.mainThreadTime = null;
    // Flush the frame first so the button state renders, then block
    setTimeout(() => {
      const data = this.generateData();
      const start = performance.now();
      data.sort((a, b) => a - b);
      this.mainThreadTime = Math.round(performance.now() - start);
      this.isRunningMain = false;
    }, 0);
  }

  /** Sort in a Web Worker — UI stays responsive (counter keeps ticking) */
  runWithWorker(): void {
    if (!isPlatformBrowser(this.platformId) || !this.workerSupported) return;
    this.isRunningWorker = true;
    this.workerTime = null;

    const data = this.generateData();
    // Use a simple relative path here to avoid `import.meta` compilation issues in the test environment.
    // In production builds Angular's worker bundling will replace this as needed.
    const worker = new Worker('../../workers/heavy.worker', { type: 'module' });
    const start = performance.now();

    worker.onmessage = () => {
      this.zone.run(() => {
        this.workerTime = Math.round(performance.now() - start);
        this.isRunningWorker = false;
      });
      worker.terminate();
    };

    worker.onerror = (err) => {
      console.error('Worker error:', err);
      this.zone.run(() => { this.isRunningWorker = false; });
      worker.terminate();
    };

    worker.postMessage({ action: 'sort', data });
  }

  ngOnDestroy(): void {
    if (this.timerRef !== null) clearInterval(this.timerRef);
  }
}
