import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Student } from '../models/student.model';
// Child component: @Input from parent, @Output + EventEmitter back to parent.
@Component({
  selector: 'app-child', standalone: true,
  template: `<div class="card"><h4>Child Component</h4>
    <p>Received via &#64;Input: <strong>{{ student.name }}</strong> ({{ student.department }})</p>
    <button (click)="notify.emit(student.name + ' was selected in the child')">Send event to parent</button></div>`,
})
export class ChildComponent implements OnChanges {
  @Input({ required: true }) student!: Student;
  @Output() notify = new EventEmitter<string>();
  ngOnChanges(changes: SimpleChanges): void { console.log('[Child] ngOnChanges', changes); }
}
