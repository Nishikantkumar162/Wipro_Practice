# TypeScript Lab Exercises

Strict-mode TypeScript (`"strict": true` in `tsconfig.json`), compiled to
CommonJS in `dist/` and run with Node.

## Run
```bash
npm install
npm run build     # tsc -> dist/
npm start         # node dist/main.js
npm run dev       # build + run in one step
npm run check     # tsc --noEmit (type-check only)
```

## Exercise → file
| Exercise | File |
|---|---|
| Variables & data types (string/number/boolean/union) | `src/basics.ts` |
| Arrays, `for` / `for...of` / `forEach` / `while` loops | `src/basics.ts` |
| Functions (typed params/returns, default parameter) | `src/basics.ts` |
| Conditions (`if/else if/else` grade calculator) | `src/basics.ts` (`gradeFor`) |
| Student class: properties, constructor (parameter properties), methods, private field with getter/setter | `src/student.ts` |
| Interfaces (`Person`, `Course`), class `implements` interface | `src/student.ts`, used in `src/main.ts` |
| Inheritance (`GraduateStudent extends Student`, `super`, method override) | `src/graduateStudent.ts` |
| Array of Student objects displayed, average, topper | `src/main.ts` |
