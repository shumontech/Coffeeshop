import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateCoffee = () => {
    const { _id, name, photo, supplier, taste, categories, price, chef } = useLoaderData();


    const handleUpdateCoffee = e => {
        e.preventDefault()
        const form = e.target;
        const formData = new FormData(form);
        const coffeeData = Object.fromEntries(formData.entries());
        console.log("coffeeData");
        console.log(coffeeData);

        fetch(`http://localhost:3000/coffees/${_id}`, {
            method: "PUT",
            headers: {
                'content-Type': 'application/json'
            },
            body: JSON.stringify(coffeeData)

        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your work has been saved",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })



    }
    return (
        <div className='p-24'>
            <div className='p-12'>
                <h1 className="6xl text-center space-y-1">Update Coffee</h1>

            </div>

            <form onSubmit={handleUpdateCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-1 '>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Name</label>
                        <input type="text" name='name' defaultValue={name} className="input" placeholder="Enter coffee name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">chef</label>
                        <input type="text" name='chef' defaultValue={chef} className="input" placeholder="Enter chef name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Supplier</label>
                        <input type="text" name='supplier' defaultValue={supplier} className="input" placeholder="Enter Supplier name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Taste</label>
                        <input type="text" name='taste' defaultValue={taste} className="input" placeholder="Enter Taste name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Categories</label>
                        <input type="text" name='categories' defaultValue={categories} className="input" placeholder="Enter Categories name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Price</label>
                        <input type="text" name='price' defaultValue={price} className="input" placeholder="Enter Price name" />
                    </fieldset>

                </div>

                <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border w-full my-6 p-4">
                    <label className="label">Photo</label>
                    <input type="text" name='photo' defaultValue={photo} className="input" placeholder="Photo URL" />
                </fieldset>

                <input type="submit" className='btn w-full' value="Add Coffee" /> {/* FIXED */}
            </form>
        </div>
    );
};

export default UpdateCoffee;