import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { StudentService } from '../services/student.service';
import { Student } from '../models/student.model';
import { StudentDialogComponent } from './student-dialog.component';
// Angular Material dashboard: MatTable + MatPaginator + MatSort + MatDialog CRUD.
// (MatToolbar and MatSidenav are in the header / app shell.)
@Component({
  selector: 'app-dashboard', standalone: true,
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatSortModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatDialogModule],
  template: `
    <h2>Student Dashboard (Angular Material)</h2>
    <p *ngIf="loading">⏳ Loading…</p>
    <p *ngIf="usingFallback" class="warn">Backend API unreachable — showing local fallback data; CRUD works in-memory.</p>
    <p *ngIf="error" class="error">{{ error }}</p>
    <mat-form-field><mat-label>Filter students</mat-label>
      <input matInput (keyup)="applyFilter($event)" placeholder="Name, roll, department…"></mat-form-field>
    <button mat-raised-button color="primary" (click)="openDialog()">➕ Add Student</button>
    <table mat-table [dataSource]="dataSource" matSort class="mat-elevation-z2">
      <ng-container matColumnDef="id"><th mat-header-cell *matHeaderCellDef mat-sort-header>ID</th>
        <td mat-cell *matCellDef="let s">{{ s.id }}</td></ng-container>
      <ng-container matColumnDef="name"><th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
        <td mat-cell *matCellDef="let s">{{ s.name }}</td></ng-container>
      <ng-container matColumnDef="roll"><th mat-header-cell *matHeaderCellDef mat-sort-header>Roll</th>
        <td mat-cell *matCellDef="let s">{{ s.roll }}</td></ng-container>
      <ng-container matColumnDef="department"><th mat-header-cell *matHeaderCellDef mat-sort-header>Department</th>
        <td mat-cell *matCellDef="let s">{{ s.department }}</td></ng-container>
      <ng-container matColumnDef="marks"><th mat-header-cell *matHeaderCellDef mat-sort-header>Marks</th>
        <td mat-cell *matCellDef="let s">{{ s.marks }}</td></ng-container>
      <ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef>Actions</th>
        <td mat-cell *matCellDef="let s">
          <button mat-button color="primary" (click)="openDialog(s)">Edit</button>
          <button mat-button color="warn" (click)="remove(s)">Delete</button></td></ng-container>
      <tr mat-header-row *matHeaderRowDef="columns"></tr>
      <tr mat-row *matRowDef="let row; columns: columns"></tr>
    </table>
    <mat-paginator [pageSizeOptions]="[5, 10, 25]" showFirstLastButtons></mat-paginator>`,
  styles: [`table { width: 100%; margin-top: 1rem; } mat-form-field { margin-right: 1rem; }`],
})
export class DashboardComponent implements OnInit {
  private service = inject(StudentService);
  private dialog = inject(MatDialog);
  columns = ['id', 'name', 'roll', 'department', 'marks', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);
  loading = false; error = ''; usingFallback = false;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void { this.load(); }
  load(): void {
    this.loading = true;
    this.service.getStudents().subscribe({
      next: data => { this.dataSource.data = data; this.loading = false;
        this.usingFallback = this.service.usingFallback;
        this.dataSource.paginator = this.paginator; this.dataSource.sort = this.sort; },
      error: err => { this.error = err.message; this.loading = false; },
    });
  }
  applyFilter(event: Event): void {
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }
  openDialog(student?: Student): void {
    this.dialog.open(StudentDialogComponent, { data: student ?? null })
      .afterClosed().subscribe((result: Student | undefined) => {
        if (!result) return;
        const request = result.id
          ? this.service.updateStudent(result.id, result)
          : this.service.addStudent(result);
        request.subscribe({ next: () => this.load(),
          error: err => this.error = err.message });
      });
  }
  remove(student: Student): void {
    if (student.id && confirm(`Delete ${student.name}?`)) {
      this.service.deleteStudent(student.id).subscribe({
        next: () => this.load(), error: err => this.error = err.message });
    }
  }
}
