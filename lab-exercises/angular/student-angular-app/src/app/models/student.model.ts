export interface Student {
  id?: number;
  name: string;
  roll: string;
  email: string;
  department: string;
  gender: string;
  marks: number;
  enrollmentDate?: string;
  fees?: number;
}
export const DEPARTMENTS = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical'];
