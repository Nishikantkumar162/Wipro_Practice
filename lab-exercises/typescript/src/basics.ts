// Variables, data types, arrays, functions, loops and conditions.
export function basicsDemo(): void {
  console.log('--- Basics: variables & data types ---');
  const studentName: string = 'Priya Nair';
  const rollNumber: number = 102;
  const isEnrolled: boolean = true;
  const cgpa: number = 9.1;
  let remarks: string | null = null;              // union type
  remarks = 'Excellent';
  console.log({ studentName, rollNumber, isEnrolled, cgpa, remarks });

  console.log('--- Arrays & loops ---');
  const subjects: string[] = ['Maths', 'Physics', 'Chemistry'];
  const marks: number[] = [92, 88, 95];
  for (let i = 0; i < subjects.length; i++) console.log(`${subjects[i]}: ${marks[i]}`);
  for (const subject of subjects) console.log('Subject:', subject);
  marks.forEach((m, i) => console.log(`Mark ${i + 1} = ${m}`));

  console.log('--- Functions & conditions ---');
  console.log('Total:', totalMarks(marks), 'Average:', averageMarks(marks).toFixed(2));
  console.log('Grade for 92:', gradeFor(92), '| Grade for 45:', gradeFor(45), '| Grade for 30:', gradeFor(30));
  console.log('Greeting:', greet(studentName), '| Default:', greet());
  let countdown = 3;
  while (countdown > 0) { console.log('Countdown:', countdown); countdown--; }
}
export function totalMarks(marks: number[]): number { return marks.reduce((a, b) => a + b, 0); }
export function averageMarks(marks: number[]): number {
  return marks.length ? totalMarks(marks) / marks.length : 0;
}
export function gradeFor(marks: number): string {
  if (marks >= 90) return 'A';
  else if (marks >= 75) return 'B';
  else if (marks >= 60) return 'C';
  else if (marks >= 40) return 'D';
  else return 'F (Fail)';
}
export function greet(name: string = 'Student'): string { return `Hello, ${name}!`; }
