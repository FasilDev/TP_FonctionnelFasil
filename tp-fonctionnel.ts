// PARTIE 1 - Fonctions pures et effets de bord

let counter = 0;

function add(a: number, b: number): number {
  return a + b;
}

function increment(): number {
  counter++;
  return counter;
}

console.log(add(2, 3));
console.log(increment());
console.log(increment());
console.log(increment());

// PARTIE 2 - Immutabilité

const student = { name: "Léo", grade: 14 };

function updateGrade(student: { name: string; grade: number }, newGrade: number) {
  return { ...student, grade: newGrade };
}

const updatedStudent = updateGrade(student, 18);
console.log(updatedStudent);
console.log(student);

// PARTIE 3 - Fonctions d'ordre supérieur

function applyNTimes(f: (x: number) => number, n: number, x: number): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

const double = (x: number) => x * 2;

console.log(applyNTimes(double, 3, 1)); // 8

// PARTIE 4 - Map, filter, reduce

const numbers = [1, 2, 3, 4, 5, 6];

const result = numbers
  .filter((x) => x % 2 === 0)
  .map((x) => x * 2)
  .reduce((acc, x) => acc + x, 0);

console.log(result); // 24

function sum(arr: number[]): number {
  return arr.reduce((acc, x) => acc + x, 0);
}

function average(arr: number[]): number {
  return arr.length === 0 ? 0 : sum(arr) / arr.length;
}

function product(arr: number[]): number {
  return arr.reduce((acc, x) => acc * x, 1);
}

console.log(sum(numbers));
console.log(average(numbers));
console.log(product([1, 2, 3, 4]));

// PARTIE 5 - Autres fonctions de liste

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];


const firstAdult = users.find((u) => u.age >= 18);
console.log(firstAdult);


const hasMinor = users.some((u) => u.age < 18);
const allAbove10 = users.every((u) => u.age > 10);
console.log(hasMinor);
console.log(allAbove10);


const names = users.map((u) => u.name);
console.log(names.includes("Alice"));
console.log(names.includes("Eve"));


const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const allHobbies = usersWithHobbies.flatMap((u) => u.hobbies);
console.log(allHobbies);


const sortedUsers = [...users].sort((a, b) => a.age - b.age);
const youngest2 = sortedUsers.slice(0, 2);
console.log(youngest2);
console.log(users);
