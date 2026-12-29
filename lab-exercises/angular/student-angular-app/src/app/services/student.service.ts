import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Student } from '../models/student.model';
import { environment } from '../../environments/environment';

// Dependency injection: providedIn root, HttpClient injected into the service.
@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/students`;
  /** True when the Spring Boot API was unreachable and local data is shown. */
  usingFallback = false;

  private fallback: Student[] = [
    { id: 1, name: 'Aarav Sharma', roll: 'CS101', email: 'aarav@example.com', department: 'Computer Science', gender: 'Male', marks: 88, enrollmentDate: '2026-07-01', fees: 75000 },
    { id: 2, name: 'Priya Nair', roll: 'IT102', email: 'priya@example.com', department: 'Information Technology', gender: 'Female', marks: 92, enrollmentDate: '2026-07-02', fees: 72000 },
    { id: 3, name: 'Rohan Verma', roll: 'EC103', email: 'rohan@example.com', department: 'Electronics', gender: 'Male', marks: 67, enrollmentDate: '2026-07-03', fees: 68000 },
    { id: 4, name: 'Sneha Patel', roll: 'CS104', email: 'sneha@example.com', department: 'Computer Science', gender: 'Female', marks: 95, enrollmentDate: '2026-07-04', fees: 75000 },
    { id: 5, name: 'Kiran Das', roll: 'ME105', email: 'kiran@example.com', department: 'Mechanical', gender: 'Male', marks: 54, enrollmentDate: '2026-07-05', fees: 65000 },
  ];

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl).pipe(
      tap(() => (this.usingFallback = false)),
      catchError(() => { this.usingFallback = true; return of([...this.fallback]); }),
    );
  }
  getStudentById(id: number): Observable<Student | undefined> {
    return this.http.get<Student>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => { this.usingFallback = true;
        return of(this.fallback.find(s => s.id === id)); }),
    );
  }
  addStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student).pipe(
      catchError(() => { this.usingFallback = true;
        const created = { ...student, id: Math.max(0, ...this.fallback.map(s => s.id ?? 0)) + 1 };
        this.fallback.push(created); return of(created); }),
    );
  }
  updateStudent(id: number, student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.apiUrl}/${id}`, student).pipe(
      catchError(() => { this.usingFallback = true;
        const updated = { ...student, id };
        this.fallback = this.fallback.map(s => (s.id === id ? updated : s));
        return of(updated); }),
    );
  }
  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => { this.usingFallback = true;
        this.fallback = this.fallback.filter(s => s.id !== id); return of(undefined); }),
    );
  }
}
