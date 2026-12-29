"use strict";
// - Type Inference (data type NOT specified) and Annotation (specified data types)
Object.defineProperty(exports, "__esModule", { value: true });
// let a: string = "hello";
// a = "pol";
// a = "bye";
// console.log(a);
// ====================
// primitive data types:
// 1. string,
let val = "Shubham";
// 2. boolean,
let val2 = true;
// 3. number,
let b = 90;
// 4. undefined,
let h = undefined;
// 5. bigint,
let g = 79697678n; // 'n' is added at last..
// 6. symbol
let y = Symbol("hello");
// ====================
// *** array types: 
// 1. any: allows all data types, allows updated        ==> * NEVER use this
// 2. unknown: allows all data types, gives error when updated      ==> * USE when u are unsure what data type the API sends in response
// 3. never: don't allow any data types         ==> * no value, no nothing. only blank
// console.log("arrays tuples.");
// let a: unknown = "faizal";
// console.log(a.toUpperCase());    // * "unknown" type can't be updated in .ts
// let y: never;    // * only blank
// - Arrays     ==> dynamic list => can have any no. of elements
let arr = [
    5, 6, 7, 8, 9, 0, 67, 8, 9, 0, 6, 5, 43, 2, 3, 4, 5, 6, 7, 8, 9, 0, 87, 6, 5,
    4, 3,
];
let arr1 = ["jio", "pol", "john"];
let arrBol = [true, false, true, true, true];
// array of objects:
let data = [{ name: "pol" }, { name: "pol" }, { name: "pol" }];
// ====================
// - Tuples     ==> static list => needs to decide 'types' and 'count' of elements in advance
let arr2 = [56, 78, "pol", true];
// tuple of objects:
let data2 = [{ name: "pol" }, { name: "pol" }, { name: "pol" }];
// ====================
// some more types:
// - enums - options  // we'll learn more on backend (api response)
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 0] = "ADMIN";
    Role[Role["SUP_ADMIN"] = 1] = "SUP_ADMIN";
    Role[Role["USER"] = 2] = "USER";
})(Role || (Role = {}));
let role = Role.USER;
// let role2: Role = Role.PUBLIC;   // gives error..
// - union - ek se jyada
let yolo = "rahul"; // ** allows multiple data types: (say: string, number, boolean and bigint)
yolo = 90;
yolo = true;
yolo = 90n;
let status = "pending";
// let status2: Status = "damage";  // gives error..
//# sourceMappingURL=index.js.map