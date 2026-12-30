import React, { useState } from "react";

// 1> BRUTE FORCE METHOD: managing each form field with a separate state variable.
// 2> BETTER (REFACTORING METHOD): it is better to use a single state object (formData) to manage all form fields (name, email, password).
// 3> BEST (REFACTORING METHOD): using a single state object (formData) and a single handleChange function to manage all form fields (name, email, password).

const Web = () => {
  // 2>  3>
  const [formData, setFormData] = useState({});

  // 2>  3>
  // console.log(formData);

  //   1>
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //   3>
  const handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };


  return (
    <div className=" flex flex-col gap-5 w-60">
      <input
        // 3>  *U* name attribute makes it possible to identify which input field is being changed, allowing the handleChange function to update the corresponding property
        name="name"
        // 1>
        onChange={(e) => {
          console.log(e.target.value);
          setName(e.target.value);
        }}
        // 2>
        // onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        // 3>
        // onChange={handleChange}
        className="border-2"
        type="text"
        placeholder="Name"
      />
      <input
        // 3>
        name="email"
        // 1>
        onChange={(e) => {
          console.log(e.target.value);
          setEmail(e.target.value);
        }}
        // 2>
        // onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        // 3>
        // onChange={handleChange}
        className="border-2"
        type="text"
        placeholder="Email"
      />
      <input
        // 3>
        name="password"
        // 1>
        onChange={(e) => {
          console.log(e.target.value);
          setPassword(e.target.value);
        }}
        // 2>
        // onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        // 3>
        // onChange={handleChange}
        className="border-2"
        type="text"
        placeholder="Password"
      />

      {/* 3> */}
      {/* <h1>This is name - {formData.name}</h1>
      <h1>This is email - {formData.email}</h1>
      <h1>This is Password - {formData.password}</h1> */}
    </div>
  );
};

export default Web;