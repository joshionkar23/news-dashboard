import { Component } from '@angular/core';

@Component({
  selector: 'app-memory-demo',
  templateUrl: './memory-demo.component.html',
  styleUrls: ['./memory-demo.component.scss'],
})
export class MemoryDemoComponent {
  showLeaky = false;
  showFixed = false;
  leakyMountCount = 0;
  fixedMountCount = 0;
  leakyActiveSubscriptions = 0;
  fixedActiveSubscriptions = 0;

  toggleLeaky(): void {
    this.showLeaky = !this.showLeaky;
    if (this.showLeaky) {
      this.leakyMountCount++;
      this.leakyActiveSubscriptions++;
    }
  }

  toggleFixed(): void {
    this.showFixed = !this.showFixed;
    if (this.showFixed) {
      this.fixedMountCount++;
      this.fixedActiveSubscriptions++;
    } else {
      if (this.fixedActiveSubscriptions > 0) this.fixedActiveSubscriptions--;
    }
  }
}
