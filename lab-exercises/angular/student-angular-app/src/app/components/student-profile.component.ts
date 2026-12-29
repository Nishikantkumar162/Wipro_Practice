import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Interpolation, property/event/two-way binding, ngClass/ngStyle and pipes.
@Component({
  selector: 'app-student-profile', standalone: true, imports: [CommonModule, FormsModule],
  template: `
    <section class="card"><h2>Student Profile</h2>
      <p>Name (interpolation + UpperCase pipe): <strong>{{ name | uppercase }}</strong></p>
      <p>Department: {{ department }} · Enrolled: {{ enrollmentDate | date:'dd MMM yyyy' }}</p>
      <p>Fees (Currency pipe): {{ fees | currency:'INR' }} · CGPA (Decimal pipe): {{ cgpa | number:'1.2-2' }}</p>
      <p [ngClass]="{ pass: marks >= 40, fail: marks < 40 }"
         [ngStyle]="{ 'font-weight': marks >= 90 ? 'bold' : 'normal' }">
        Marks: {{ marks }} — {{ marks >= 40 ? 'Pass' : 'Fail' }}</p>
      <label>Two-way binding [(ngModel)] — edit name:
        <input [(ngModel)]="name" name="name"></label>
      <label>Marks: <input type="number" [(ngModel)]="marks" name="marks" min="0" max="100"></label>
      <p><button [disabled]="!name" [title]="'Save profile of ' + name" (click)="save()">Save (event + property binding)</button></p>
      <p *ngIf="savedMessage" class="success">{{ savedMessage }}</p>
    </section>`,
})
export class StudentProfileComponent {
  name = 'Nishikant Kumar'; department = 'Computer Science';
  enrollmentDate = new Date(2026, 6, 1); fees = 75000; cgpa = 8.756; marks = 88;
  savedMessage = '';
  save(): void { this.savedMessage = `Profile saved for ${this.name} with ${this.marks} marks.`; }
}
