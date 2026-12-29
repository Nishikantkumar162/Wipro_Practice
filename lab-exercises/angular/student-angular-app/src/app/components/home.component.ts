import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ParentComponent } from './parent.component';
import { LifecycleComponent } from './lifecycle.component';
@Component({
  selector: 'app-home', standalone: true, imports: [CommonModule, RouterLink, ParentComponent, LifecycleComponent],
  template: `
    <section class="card"><h1>Welcome to {{ title }}!</h1>
      <p>{{ description }}</p>
      <p><a routerLink="/students">View students</a> · <a routerLink="/add-student">Add a student</a> ·
         <a routerLink="/dashboard">Material dashboard</a></p></section>
    <app-parent></app-parent>
    <section class="card"><h3>Lifecycle Hooks</h3>
      <button (click)="counter = counter + 1">Change input ({{ counter }})</button>
      <button (click)="showLifecycle = !showLifecycle">{{ showLifecycle ? 'Destroy' : 'Create' }} component</button>
      <app-lifecycle *ngIf="showLifecycle" [value]="counter"><p>Projected content (ng-content)</p></app-lifecycle>
    </section>`,
})
export class HomeComponent {
  title = 'Student Management System';
  description = 'Angular lab exercises: components, binding, directives, pipes, services, routing, forms, HttpClient and Angular Material.';
  counter = 0; showLifecycle = true;
}
