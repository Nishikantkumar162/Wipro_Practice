// Interfaces + a Student class (properties, constructor, methods).
export interface Person {
  name: string;
  email: string;
  displayInfo(): string;
}
export interface Course { code: string; title: string; credits: number; }

export class Student implements Person {
  // Parameter properties: declared and assigned via the constructor.
  constructor(
    public readonly id: number,
    public name: string,
    public email: string,
    public department: string,
    private marks: number,
  ) {}
  getMarks(): number { return this.marks; }
  setMarks(marks: number): void {
    if (marks < 0 || marks > 100) throw new Error('Marks must be between 0 and 100');
    this.marks = marks;
  }
  isPass(): boolean { return this.marks >= 40; }
  displayInfo(): string {
    return `#${this.id} ${this.name} (${this.department}) — ${this.marks} marks — ${this.isPass() ? 'Pass' : 'Fail'} — ${this.email}`;
  }
}
