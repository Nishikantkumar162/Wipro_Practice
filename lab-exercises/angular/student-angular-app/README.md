# Student Angular App — Angular Lab Exercises

Angular 18 standalone components + Angular Material. Talks to the Spring Boot
API at `http://localhost:8080/api` (change in `src/environments/environment.ts`);
when the API is unreachable it falls back to clearly-labelled local data so
every exercise can still be demonstrated.

## Run
```bash
npm install
npm start          # ng serve -> http://localhost:4200
npm run build      # ng build -> dist/
```

## Exercise → where to see it
| Exercise | File(s) | Route |
|---|---|---|
| Header / Footer / Home / Student components | `src/app/components/{header,footer,home,student-list}.component.ts` | all, `/home`, `/students` |
| Interpolation, property / event / two-way binding (ngModel), Student Profile | `student-profile.component.ts` | `/profile` |
| `@if` / `@for` / `@switch` AND `*ngIf` / `*ngFor` / `*ngSwitch`, ngClass, ngStyle | `student-list.component.ts`, `student-card.component.ts` | `/students` |
| UpperCase / Date / Currency / Decimal pipes | `student-list`, `student-detail`, `student-profile` | `/students`, `/profile` |
| Student list with department filtering | `student-list.component.ts` | `/students` |
| Parent/Child `@Input` / `@Output` + EventEmitter, reusable StudentCard | `parent/child/student-card.component.ts` | `/home`, `/students` |
| Lifecycle: ngOnChanges, ngOnInit, ngDoCheck, ngAfterContentInit/Checked, ngAfterViewInit/Checked, ngOnDestroy (console logs, timer cleanup) | `lifecycle.component.ts`; ngOnInit loads records + ngOnDestroy unsubscribes in `student-list` | `/home`, `/students` |
| StudentService getStudents/getStudentById/addStudent/updateStudent/deleteStudent + DI (`providedIn: 'root'`, `inject()`) | `src/app/services/student.service.ts` | — |
| Routing `/home` `/students` `/students/:id` `/add-student`, RouterLink/RouterOutlet, dynamic routing | `src/app/app.routes.ts`, `app.component.ts`, `student-detail.component.ts` | as listed |
| HttpClient to Spring Boot API, loading/error handling, local fallback | `student.service.ts` (catchError fallback), list/detail/dashboard | `/students`, `/dashboard` |
| Template-driven AND reactive registration forms; required/minLength/email/pattern/min/max validation messages; submit to API | `registration.component.ts` | `/add-student` |
| Angular Material dashboard: MatToolbar, MatSidenav, MatTable, MatPaginator, MatSort, MatFormField, MatInput, MatButton, MatDialog + CRUD | `header/app/dashboard/student-dialog.component.ts` | `/dashboard` |

## Screenshots (expected outcomes)

Captured by running the application. See also the root [`TEST-RESULTS.md`](../../../TEST-RESULTS.md).

### Home — Header/Footer/Home components and RouterLink navigation

![Home — Header/Footer/Home components and RouterLink navigation](screenshots/13-angular-home.svg)

### Students — list with department filtering, directives and pipes

![Students — list with department filtering, directives and pipes](screenshots/14-angular-students.svg)

### Material Dashboard — MatTable, MatPaginator, MatSort, filter and CRUD

![Material Dashboard — MatTable, MatPaginator, MatSort, filter and CRUD](screenshots/15-angular-dashboard.svg)

### Add Student — template-driven and reactive forms with validation

![Add Student — template-driven and reactive forms with validation](screenshots/16-angular-add-student.svg)
