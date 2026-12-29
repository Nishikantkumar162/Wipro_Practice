import { Component, Input, OnChanges, OnInit, DoCheck, AfterContentInit,
  AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
// Every lifecycle hook, logging to the console; timer cleaned up in ngOnDestroy.
@Component({
  selector: 'app-lifecycle', standalone: true,
  template: `<div class="card"><h4>Lifecycle Demo</h4>
    <p>Input value: {{ value }} · Seconds alive: {{ seconds }} (watch the console)</p>
    <ng-content></ng-content></div>`,
})
export class LifecycleComponent implements OnChanges, OnInit, DoCheck, AfterContentInit,
    AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input() value = 0;
  seconds = 0;
  private timer?: ReturnType<typeof setInterval>;
  ngOnChanges(changes: SimpleChanges): void { console.log('[Lifecycle] ngOnChanges', changes); }
  ngOnInit(): void {
    console.log('[Lifecycle] ngOnInit — load records / start timer here');
    this.timer = setInterval(() => this.seconds++, 1000);
  }
  ngDoCheck(): void { console.log('[Lifecycle] ngDoCheck'); }
  ngAfterContentInit(): void { console.log('[Lifecycle] ngAfterContentInit'); }
  ngAfterContentChecked(): void { console.log('[Lifecycle] ngAfterContentChecked'); }
  ngAfterViewInit(): void { console.log('[Lifecycle] ngAfterViewInit'); }
  ngAfterViewChecked(): void { console.log('[Lifecycle] ngAfterViewChecked'); }
  ngOnDestroy(): void {
    console.log('[Lifecycle] ngOnDestroy — cleanup');
    if (this.timer) clearInterval(this.timer);
  }
}
