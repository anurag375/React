"use strict";
// Objects:
Object.defineProperty(exports, "__esModule", { value: true });
// # with Inference:
// let userObj = {
//   name: "rahul",
//   age: 45,
//   company: "sheryians",
//   address: {
//     street: "Malabar road",
//     city: "Mumbai",
//     state: "Maharastra",
//   },
// };
// ====================
// # with Annotation:
// // 1. (set type while declaring)
// // 2. (set type separately)
// ** type alias:
// type UserObj = {
//   name: string;
//   age: number;
//   company: string;
//   address: {
//     street: string;
//     city: string;
//     state: string;
//   };
//   employeeId?: string;   // ** ? = optional field
// };
// let userObj: UserObj = {
//   name: "rahul",
//   age: 45,
//   company: "sheryians",
//   address: {
//     street: "Malabar road",
//     city: "Mumbai",
//     state: "Maharastra",
//   },
// };
// userObj.name = "pl";
// userObj.employeeId = "spl89";    // ** 
// console.log(userObj);
// ====================
// 
// ** b: number = 9     // default parameter value
// void => no return type
// ***U***
// let sum = (a: number, b: () => number): number => {  // ** outer type is the type that the function returns
//   console.log(a);
//   let data = b();
//   return a + data;
// };
// // let res: number = sum(78, 78);
// // console.log(res);
// let val = sum(78, () => 56); // paasing a callback function as an argument => returns 56
// console.log(val);
// // let val = sum(78, () => {}); // argumentof type void
// ==================== goldman sachs   ==> JS concepts: cunning, closure..
// let sum = (a: number) => {
//     return (b: number) => {
//         if (b !== undefined) return sum(a + b);
//         return a;
//     };
// };
// let data = sum(23)(45)(78)(45)(74)(76)();    // (): return number    // no (): return function
// console.log(data);
// let data = sum(89)(78)();   // 167
// console.log(data);
// ====================
// let sum = (a: number) => (b?: number) => {
//   if (b !== undefined) return sum(a + b);
//   return a;
// };
// let data = sum(23)(45)();
// console.log(data);
// ====================
// rest parameter: allows to pass multiple arguments of same type in a function
let sum = (...rest) => {
    // console.log(rest);   // [67, 78, 90, 87, 6, 5, 4, 3, 2, 6, 4, 5, 6]
    let data = rest.reduce((a, v) => a + v, 0);
    return data;
};
let res = sum(67, 78, 90, 87, 6, 5, 4, 3, 2, 6, 4, 5, 6); // if any element was string => the code would break (and returns concated)
console.log(res);
//# sourceMappingURL=index.js.map