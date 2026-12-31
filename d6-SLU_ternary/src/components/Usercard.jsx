import React from 'react'

const Usercard = ({ user }) => {
  return (
    <div className="p-4 flex flex-col gap-4 border-gray-400 border rounded bg-white">
      <div className="w-40 h-50 rounded overflow-hidden">
        <img className="h-full w-full" src={user.image} alt="" />
      </div>
      <div>
        <h1>{user.name}</h1>
        <p>{user.email}</p>
      </div>
      <button>Delete</button>
    </div>
  );
};

// RETRY:
// const Usercard = () => {
//   return (
//     <div>
//       <div>
//         <img src="" alt="" />
//       </div>
//       <div>
//         Name
//         Email
//       </div>
//       <button>Delete</button>

//     </div>
//   )
// }

export default Usercard

