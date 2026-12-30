
// console.log(React);


import React from "react";

let root = document.querySelector("#root");

let h1 = React.createElement("h1", {}, "i'm a react h1");

console.log(h1);

ReactDOM.createRoot(root).render(h1);



// **U** 
//  Uncaught TypeError: Failed to resolve module specifier "react". Relative references must start with either "/", "./", or "../".



// npm init -y  ==> installs package.json
// add 
//  // "dev": "run script.js"     to .json
// change
//  // "type": "module"     to .json
// npm run dev