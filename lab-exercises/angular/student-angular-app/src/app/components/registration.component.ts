import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudentService } from '../services/student.service';
import { Student, DEPARTMENTS } from '../models/student.model';
// Add-student page: template-driven AND reactive forms, both submitting to the API.
@Component({
  selector: 'app-registration', standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  template: `
    <h2>Add Student — Registration Forms</h2>
    <p><button (click)="mode = 'template'">Template-driven</button>
       <button (click)="mode = 'reactive'">Reactive</button></p>
    <p *ngIf="message" class="success">{{ message }} <a routerLink="/students">View students</a></p>
    <p *ngIf="error" class="error">{{ error }}</p>

    <section class="card" *ngIf="mode === 'template'">
      <h3>Template-Driven Form</h3>
      <form #f="ngForm" (ngSubmit)="submitTemplate(f)" novalidate>
        <label>Full name <input name="name" ngModel required minlength="3" #name="ngModel"></label>
        <p class="error" *ngIf="name.invalid && name.touched">Name is required (min 3 characters).</p>
        <label>Roll (e.g. CS101) <input name="roll" ngModel required pattern="[A-Z]{2}[0-9]{3}" #roll="ngModel"></label>
        <p class="error" *ngIf="roll.invalid && roll.touched">Roll must look like CS101.</p>
        <label>Email <input name="email" type="email" ngModel required email #email="ngModel"></label>
        <p class="error" *ngIf="email.invalid && email.touched">Enter a valid email.</p>
        <label>Department <select name="department" ngModel required #dept="ngModel">
          <option value="">-- Select --</option><option *ngFor="let d of departments" [value]="d">{{ d }}</option></select></label>
        <p class="error" *ngIf="dept.invalid && dept.touched">Select a department.</p>
        <label>Gender <select name="gender" ngModel required>
          <option value="">-- Select --</option><option>Female</option><option>Male</option><option>Other</option></select></label>
        <label>Marks (0–100) <input name="marks" type="number" ngModel required min="0" max="100" #marks="ngModel"></label>
        <p class="error" *ngIf="marks.invalid && marks.touched">Marks must be between 0 and 100.</p>
        <p><button type="submit" [disabled]="f.invalid">Register (template-driven)</button></p>
      </form>
    </section>

    <section class="card" *ngIf="mode === 'reactive'">
      <h3>Reactive Form</h3>
      <form [formGroup]="form" (ngSubmit)="submitReactive()" novalidate>
        <label>Full name <input formControlName="name"></label>
        <p class="error" *ngIf="form.controls.name.invalid && form.controls.name.touched">Name is required (min 3 characters).</p>
        <label>Roll (e.g. CS101) <input formControlName="roll"></label>
        <p class="error" *ngIf="form.controls.roll.invalid && form.controls.roll.touched">Roll must look like CS101.</p>
        <label>Email <input formControlName="email" type="email"></label>
        <p class="error" *ngIf="form.controls.email.invalid && form.controls.email.touched">Enter a valid email.</p>
        <label>Department <select formControlName="department">
          <option value="">-- Select --</option><option *ngFor="let d of departments" [value]="d">{{ d }}</option></select></label>
        <p class="error" *ngIf="form.controls.department.invalid && form.controls.department.touched">Select a department.</p>
        <label>Gender <select formControlName="gender">
          <option value="">-- Select --</option><option>Female</option><option>Male</option><option>Other</option></select></label>
        <label>Marks (0–100) <input formControlName="marks" type="number"></label>
        <p class="error" *ngIf="form.controls.marks.invalid && form.controls.marks.touched">Marks must be between 0 and 100.</p>
        <p><button type="submit" [disabled]="form.invalid">Register (reactive)</button></p>
      </form>
    </section>`,
})
export class RegistrationComponent {
  private service = inject(StudentService);
  private fb = inject(FormBuilder);
  departments = DEPARTMENTS;
  mode: 'template' | 'reactive' = 'template';
  message = ''; error = '';
  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    roll: ['', [Validators.required, Validators.pattern(/^[A-Z]{2}\d{3}$/)]],
    email: ['', [Validators.required, Validators.email]],
    department: ['', Validators.required],
    gender: ['', Validators.required],
    marks: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
  });
  private save(student: Student): void {
    this.message = ''; this.error = '';
    this.service.addStudent(student).subscribe({
      next: created => this.message =
        `Registered ${created.name} (ID ${created.id})${this.service.usingFallback ? ' — saved to local fallback data (API unreachable)' : ' via API'}.`,
      error: err => this.error = 'Registration failed: ' + err.message,
    });
  }
  submitTemplate(f: NgForm): void { if (f.valid) this.save(f.value as Student); }
  submitReactive(): void { if (this.form.valid) this.save(this.form.getRawValue()); }
}
