import { Student } from './student';
// Inheritance: GraduateStudent extends Student and overrides displayInfo().
export class GraduateStudent extends Student {
  constructor(
    id: number, name: string, email: string, department: string, marks: number,
    public thesisTopic: string,
    public supervisor: string,
  ) { super(id, name, email, department, marks); }
  override displayInfo(): string {
    return `${super.displayInfo()} | Thesis: "${this.thesisTopic}" (Supervisor: ${this.supervisor})`;
  }
}
