import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-header', standalone: true,
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary">
      <button mat-button (click)="toggleSidenav.emit()" aria-label="Toggle menu">☰</button>
      <span>🎓 StudentApp</span><span class="spacer"></span>
      <a mat-button routerLink="/home" routerLinkActive="active">Home</a>
      <a mat-button routerLink="/students" routerLinkActive="active">Students</a>
      <a mat-button routerLink="/add-student" routerLinkActive="active">Add Student</a>
      <a mat-button routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
      <a mat-button routerLink="/profile" routerLinkActive="active">Profile</a>
    </mat-toolbar>`,
  styles: [`.spacer { flex: 1; } .active { text-decoration: underline; }`],
})
export class HeaderComponent { @Output() toggleSidenav = new EventEmitter<void>(); }
