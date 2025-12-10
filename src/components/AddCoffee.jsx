import React from 'react';
import Swal from 'sweetalert2';

const AddCoffee = () => {

    const handleAddCoffee = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newCoffee = Object.fromEntries(formData.entries());
        console.log(newCoffee);
        fetch('http://localhost:3000/coffees', {
            method: "post",
            headers:
            {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newCoffee)
        })
            .then(res => res.json())
            .then(data => {
                if (data.inserted) {
                    console.log("data added successfully");
            
                    // Swal.fire({
                    //     title: "Added successfully",
                    //     icon: "success",
                    //     draggable: true
                    // });
                    Swal.fire({
  title: "Coffee Added!",
  text: "Your new coffee item is saved successfully.",
  icon: "success",
  background: "rgba(0,0,0,0.8)",
  color: "#fff",
  confirmButtonColor: "#4ade80",
  backdrop: `rgba(0,0,0,0.4)`
});
                }
            })
    };

    return (
        <div className='p-24'>
            <div className='p-12'>
                <h2 className="6xl text-center space-y-1">Add Coffee</h2>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae ut quisquam nihil aut nam doloremque facilis.</p>
            </div>

            <form onSubmit={handleAddCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-1 '>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Name</label>
                        <input type="text" name='name' className="input" placeholder="Enter coffee name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Chef</label>
                        <input type="text" name='chef' className="input" placeholder="Enter chef name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Supplier</label>
                        <input type="text" name='supplier' className="input" placeholder="Enter Supplier name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Taste</label>
                        <input type="text" name='taste' className="input" placeholder="Enter Taste name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Categories</label>
                        <input type="text" name='categories' className="input" placeholder="Enter Categories name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border p-2 m-2">
                        <label className="label">Price</label>
                        <input type="text" name='price' className="input" placeholder="Enter Price name" />
                    </fieldset>

                </div>

                <fieldset className="fieldset bg-base-200 border-base-100 rounded-box border w-full my-6 p-4">
                    <label className="label">Photo</label>
                    <input type="text" name='photo' className="input" placeholder="Photo URL" />
                </fieldset>

                <input type="submit" className='btn w-full' value="Add Coffee" /> {/* FIXED */}
            </form>
        </div>
    );
};

export default AddCoffee;
