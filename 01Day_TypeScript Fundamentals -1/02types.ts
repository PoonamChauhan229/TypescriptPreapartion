// 1- Primitive types

let userName: string = "Poonam";
let age: number = 25;
let isLoggedIn: boolean = true;
let emptyValue: null = null;
let notAssigned: undefined = undefined;

//2- Special Types

// any
let data: any = "Hello";
data = 10;       // allowed
data = true;     // allowed

// unknown (safer than any)
let value: unknown = "Hello";

if (typeof value === "string") {
  console.log(value.toUpperCase()); // safe
}

// void (used in functions with no return)
function greet(): void {
  console.log("Hello!");
}

// never (function that never returns)
function throwError(): never {
  throw new Error("Something went wrong");
}

// 3- Arrays

// number[]
let numbers: number[] = [1, 2, 3, 4];

// Array<string>
let names: Array<string> = ["Poonam", "Rahul", "Amit"];

// Array >> mixed values

//unions
let data1: (number | string)[] = [1, 2, "hello"]; 
// Using any[] >Not Recommended
let data2: any[] = [1, "hello", true, {}, []];
// Using unknown[] (Safer than any)
let data3: unknown[] = [1, "hello", true, {}, []];

// 4- Tuples 
// Tuples are arrays with:
    // Fixed length
    // Fixed types
    // Fixed order
// A tuple is an array where we already know how many elements, what type, and in what order.”
let user: [string, number] = ["Poonam", 25];
console.log(user[0]); // "Poonam"
console.log(user[1]); // 25

// Difference Tuple vs Array
// Array >> No fixed order , neither length
let arr: (string | number)[] = ["Poonam", 25, "Dev"];
// Tuple >> Fixed structure
let newuser: [string, number] = ["Poonam", 25];
let newuser2: [string, number?] = ["Poonam"]; // Optional


// Enums
// Enums (short for Enumerations) are used to define a set of named constant values
// “Enums allow us to give meaningful names to a group of constant values.”

// Numeric Enum (Default) >>By default, values start from 0
enum Status {
  Pending,
  Completed,
  Failed
}
console.log(Status.Pending);   // 0
console.log(Status.Completed); // 1

// Custom Numeric Enum
enum Status {
  Pending1 = 1,
  Completed1 = 2,
  Failed1 = 3
}

// String Enum (Most Used in Real Projects)
enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}

let userRole: Role = Role.Admin;



