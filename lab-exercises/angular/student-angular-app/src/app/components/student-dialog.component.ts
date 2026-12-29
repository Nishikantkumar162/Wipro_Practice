import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Student, DEPARTMENTS } from '../models/student.model';
// MatDialog form used by the dashboard for add/edit (CRUD).
@Component({
  selector: 'app-student-dialog', standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data?.id ? 'Edit' : 'Add' }} Student</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="dialog-form">
        <mat-form-field><mat-label>Name</mat-label><input matInput formControlName="name">
          <mat-error *ngIf="form.controls.name.invalid">Name required (min 3 chars)</mat-error></mat-form-field>
        <mat-form-field><mat-label>Roll (CS101)</mat-label><input matInput formControlName="roll">
          <mat-error *ngIf="form.controls.roll.invalid">Roll must look like CS101</mat-error></mat-form-field>
        <mat-form-field><mat-label>Email</mat-label><input matInput formControlName="email">
          <mat-error *ngIf="form.controls.email.invalid">Valid email required</mat-error></mat-form-field>
        <mat-form-field><mat-label>Department</mat-label>
          <input matInput formControlName="department" [attr.list]="'depts'">
          <datalist id="depts"><option *ngFor="let d of departments" [value]="d"></option></datalist>
        </mat-form-field>
        <mat-form-field><mat-label>Gender</mat-label><input matInput formControlName="gender"></mat-form-field>
        <mat-form-field><mat-label>Marks</mat-label><input matInput type="number" formControlName="marks">
          <mat-error *ngIf="form.controls.marks.invalid">Marks 0–100</mat-error></mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Cancel</button>
      <button mat-raised-button color="primary" [disabled]="form.invalid" (click)="save()">Save</button>
    </mat-dialog-actions>`,
  styles: [`.dialog-form { display: flex; flex-direction: column; min-width: 320px; padding-top: .5rem; }`],
})
export class StudentDialogComponent {
  private fb = inject(FormBuilder);
  dialogRef = inject(MatDialogRef<StudentDialogComponent>);
  data = inject<Student | null>(MAT_DIALOG_DATA);
  departments = DEPARTMENTS;
  form = this.fb.nonNullable.group({
    name: [this.data?.name ?? '', [Validators.required, Validators.minLength(3)]],
    roll: [this.data?.roll ?? '', [Validators.required, Validators.pattern(/^[A-Z]{2}\d{3}$/)]],
    email: [this.data?.email ?? '', [Validators.required, Validators.email]],
    department: [this.data?.department ?? 'Computer Science', Validators.required],
    gender: [this.data?.gender ?? 'Female', Validators.required],
    marks: [this.data?.marks ?? 0, [Validators.required, Validators.min(0), Validators.max(100)]],
  });
  save(): void { this.dialogRef.close({ ...this.form.getRawValue(), id: this.data?.id } as Student); }
}
