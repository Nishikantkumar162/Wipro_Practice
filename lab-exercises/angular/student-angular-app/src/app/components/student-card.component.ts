import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Student } from '../models/student.model';
// Reusable component: @Input receives data, @Output emits events to the parent.
@Component({
  selector: 'app-student-card', standalone: true, imports: [CommonModule, RouterLink],
  template: `
    <article class="card">
      <h3>{{ student.name | uppercase }}</h3>
      <p>Roll: {{ student.roll }} · {{ student.department }}</p>
      <p [ngClass]="{ pass: student.marks >= 40, fail: student.marks < 40 }"
         [ngStyle]="{ 'font-size': student.marks >= 90 ? '1.1rem' : '1rem' }">
        Marks: {{ student.marks | number:'1.1-1' }} — {{ student.marks >= 40 ? 'Pass' : 'Fail' }}</p>
      <a [routerLink]="['/students', student.id]">View details →</a>
      <button (click)="selected.emit(student)">Select</button>
    </article>`,
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
  @Output() selected = new EventEmitter<Student>();
}
