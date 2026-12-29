import { Component } from '@angular/core';
import { ChildComponent } from './child.component';
import { Student } from '../models/student.model';
// Parent component passing data down and handling the child's event.
@Component({
  selector: 'app-parent', standalone: true, imports: [ChildComponent],
  template: `<section class="card"><h3>Parent / Child Communication</h3>
    <button (click)="nextStudent()">Pass next student to child</button>
    <app-child [student]="current" (notify)="message = $event"></app-child>
    <p>Message from child: <strong>{{ message || '(none yet)' }}</strong></p></section>`,
})
export class ParentComponent {
  private pool: Student[] = [
    { id: 1, name: 'Aarav Sharma', roll: 'CS101', email: 'aarav@example.com', department: 'Computer Science', gender: 'Male', marks: 88 },
    { id: 2, name: 'Priya Nair', roll: 'IT102', email: 'priya@example.com', department: 'Information Technology', gender: 'Female', marks: 92 },
  ];
  current = this.pool[0]; message = ''; private index = 0;
  nextStudent(): void { this.index = (this.index + 1) % this.pool.length; this.current = this.pool[this.index]; }
}
