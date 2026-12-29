import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { HeaderComponent } from './components/header.component';
import { FooterComponent } from './components/footer.component';
@Component({
  selector: 'app-root', standalone: true,
  imports: [RouterOutlet, RouterLink, MatSidenavModule, MatListModule, HeaderComponent, FooterComponent],
  template: `
    <app-header (toggleSidenav)="drawer.toggle()"></app-header>
    <mat-sidenav-container class="shell">
      <mat-sidenav #drawer mode="side" opened>
        <mat-nav-list>
          <a mat-list-item routerLink="/home">Home</a>
          <a mat-list-item routerLink="/students">Students</a>
          <a mat-list-item routerLink="/add-student">Add Student</a>
          <a mat-list-item routerLink="/dashboard">Material Dashboard</a>
          <a mat-list-item routerLink="/profile">Student Profile</a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content>
        <main class="container"><router-outlet></router-outlet></main>
        <app-footer></app-footer>
      </mat-sidenav-content>
    </mat-sidenav-container>`,
  styles: [`.shell { min-height: calc(100vh - 64px); } mat-sidenav { width: 220px; }`],
})
export class AppComponent { title = 'student-angular-app'; }
