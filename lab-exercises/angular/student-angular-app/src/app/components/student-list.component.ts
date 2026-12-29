import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { StudentService } from '../services/student.service';
import { Student, DEPARTMENTS } from '../models/student.model';
import { StudentCardComponent } from './student-card.component';
// Student component: ngOnInit loads records via the service (DI + HttpClient),
// department filtering, new @if/@for/@switch AND legacy *ngIf/*ngFor/*ngSwitch,
// ngClass/ngStyle and UpperCase/Date/Currency/Decimal pipes.
@Component({
  selector: 'app-student', standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, StudentCardComponent],
  template: `
    <h2>Students</h2>
    <label>Filter by department
      <select [(ngModel)]="selectedDepartment" name="department">
        <option value="">All departments</option>
        <option *ngFor="let d of departments" [value]="d">{{ d }}</option>
      </select></label>
    @if (loading) { <p>⏳ Loading students…</p> }
    @if (error) { <p class="error">{{ error }}</p> }
    @if (usingFallback) { <p class="warn">Backend API unreachable — showing local fallback data.</p> }
    @if (selected) { <p class="success">Selected: {{ selected.name }} ({{ selected.roll }})</p> }

    <h3>New control flow (&#64;for / &#64;if / &#64;switch)</h3>
    <div class="grid">
      @for (s of filtered; track s.id) {
        <div>
          <app-student-card [student]="s" (selected)="selected = $event"></app-student-card>
          @switch (grade(s.marks)) {
            @case ('A') { <p>Grade A — Excellent</p> }
            @case ('B') { <p>Grade B — Good</p> }
            @default { <p>Grade {{ grade(s.marks) }}</p> }
          }
        </div>
      } @empty { <p>No students in this department.</p> }
    </div>

    <h3>Legacy structural directives (*ngFor / *ngIf / *ngSwitch) + pipes</h3>
    <ul>
      <li *ngFor="let s of filtered">
        <a [routerLink]="['/students', s.id]">{{ s.name | uppercase }}</a> —
        {{ s.department }} — joined {{ s.enrollmentDate | date:'dd MMM yyyy' }} —
        fees {{ s.fees | currency:'INR' }} — marks {{ s.marks | number:'1.1-1' }}
        <span [ngClass]="{ pass: s.marks >= 40, fail: s.marks < 40 }"
              [ngStyle]="{ 'text-decoration': s.marks >= 90 ? 'underline' : 'none' }">
          {{ s.marks >= 40 ? 'Pass' : 'Fail' }}</span>
        <span [ngSwitch]="grade(s.marks)">
          <span *ngSwitchCase="'A'">(Distinction)</span>
          <span *ngSwitchCase="'F'">(Needs improvement)</span>
          <span *ngSwitchDefault>(Grade {{ grade(s.marks) }})</span>
        </span>
        <span *ngIf="s.marks >= 90">⭐ Topper</span>
      </li>
    </ul>
    <p *ngIf="!loading && filtered.length === 0">No records to display.</p>`,
})
export class StudentListComponent implements OnInit, OnDestroy {
  private service = inject(StudentService);
  private destroy$ = new Subject<void>();
  students: Student[] = []; departments = DEPARTMENTS;
  selectedDepartment = ''; loading = false; error = ''; usingFallback = false;
  selected?: Student;

  ngOnInit(): void {
    this.loading = true;
    this.service.getStudents().pipe(takeUntil(this.destroy$)).subscribe({
      next: data => { this.students = data; this.loading = false; this.usingFallback = this.service.usingFallback; },
      error: err => { this.error = 'Failed to load students: ' + err.message; this.loading = false; },
    });
  }
  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }
  get filtered(): Student[] {
    return this.selectedDepartment
      ? this.students.filter(s => s.department === this.selectedDepartment) : this.students;
  }
  grade(marks: number): string {
    return marks >= 90 ? 'A' : marks >= 75 ? 'B' : marks >= 60 ? 'C' : marks >= 40 ? 'D' : 'F';
  }
}
