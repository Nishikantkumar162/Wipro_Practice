import { Component } from '@angular/core';
@Component({
  selector: 'app-footer', standalone: true,
  template: `<footer>Student Management — Angular Lab Exercises · Wipro TalentNext · {{ year }}</footer>`,
  styles: [`footer { text-align: center; padding: 1rem; color: #6b7280; }`],
})
export class FooterComponent { year = new Date().getFullYear(); }
