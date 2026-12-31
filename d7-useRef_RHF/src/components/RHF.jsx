import React, { useRef, useState } from "react";
import { useForm } from 'react-hook-form';

const RHF = () => {
    console.log("RHF rendering...");

    // **
    let { register, handleSubmit, reset, formState: { errors } } = useForm();

    const formSubmit = (data) => {
        // e.preventDefault();  // no use of this
        
        console.log(data);
        reset();
    };

    return (
        <div className="w-80 h-screen">
            REACT HOOK FORM
            <form
                onSubmit={handleSubmit(formSubmit)}
                className="flex p-6 rounded bg-white flex-col gap-4"
            >
                <input
                    {...register("prodName")}
                    className="p-2 border border-gray-400 rounded"
                    type="text"
                    placeholder="Product name"
                />
                <input
                    {...register("price")}
                    className="p-2 border border-gray-400 rounded"
                    type="text"
                    placeholder="Price"
                />
                {/* <span>Select category:</span> */}
                <input
                    {...register("category")}
                    className="p-2 border border-gray-400 rounded"
                    type="text"
                    placeholder="select"
                />
                <input
                    {...register("image")}
                    className="p-2 border border-gray-400 rounded"
                    type="text"
                    placeholder="image"
                />
                <button className="p-2 bg-blue-600 text-white rounded">CREATE</button>
            </form>

        </div>
    );
};

export default RHF;