import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentService } from '../services/student.service';
import { Student } from '../models/student.model';
// Dynamic routing: reads /students/:id from ActivatedRoute.
@Component({
  selector: 'app-student-detail', standalone: true, imports: [CommonModule, RouterLink],
  template: `
    @if (loading) { <p>⏳ Loading…</p> }
    @if (error) { <p class="error">{{ error }}</p> }
    @if (student) {
      <section class="card"><h2>{{ student.name | uppercase }}</h2>
        <p>ID: {{ student.id }} · Roll: {{ student.roll }}</p>
        <p>Department: {{ student.department }} · Gender: {{ student.gender }}</p>
        <p>Email: {{ student.email }}</p>
        <p>Marks: {{ student.marks | number:'1.1-1' }} · Enrolled: {{ student.enrollmentDate | date:'dd MMM yyyy' }}
           · Fees: {{ student.fees | currency:'INR' }}</p>
      </section>
    }
    <p><a routerLink="/students">← Back to students</a></p>`,
})
export class StudentDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(StudentService);
  student?: Student; loading = false; error = '';
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading = true;
    this.service.getStudentById(id).subscribe({
      next: s => { this.student = s; this.loading = false;
        if (!s) this.error = `Student ${id} not found.`; },
      error: err => { this.error = err.message; this.loading = false; },
    });
  }
}
