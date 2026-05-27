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
      this.timerRef = setInterval(() => this.counter++, 50);
    }
  }

  private generateData(): number[] {
    return Array.from({ length: this.DATA_SIZE }, () => Math.random() * 1_000_000);
  }

  runMainThread(): void {
    this.isRunningMain = true;
    this.mainThreadTime = null;
    setTimeout(() => {
      const data = this.generateData();
      const start = performance.now();
      data.sort((a, b) => a - b);
      this.mainThreadTime = Math.round(performance.now() - start);
      this.isRunningMain = false;
    }, 0);
  }

  runWithWorker(): void {
    if (!isPlatformBrowser(this.platformId) || !this.workerSupported) return;
    this.isRunningWorker = true;
    this.workerTime = null;

    const data = this.generateData();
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
