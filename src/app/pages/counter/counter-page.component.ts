import { Component, signal } from "@angular/core";

@Component({
    templateUrl: './counter-page.component.html',
    styleUrls: ['./counter-page.component.css'],
})
    
export class CounterPageComponent {
  count = 0;
  counterSignal = signal(10);
  increment() {
    this.count++;
    this.counterSignal.update(value => value + 1);

  }

  decrement() {
    this.count--;
  }

  reset() {
    this.count = 0;
    this.counterSignal.set(0);
  }
}