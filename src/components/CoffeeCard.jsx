import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const CoffeeCard = ({ coffee }) => {
    const { _id, name, price, taste, photo, } = coffee;
    const handleDelete = (_id) => {
        console.log(_id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            console.log(result.isConfirmed);
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/coffees/${_id}`, {
                    method: "DELETE"

                })
                    .then(res => res.json())
                    .then(data => {

                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });

                        }
                    })

            }
        });

    }
    return (
        <div className="card card-side bg-base-100 shadow-sm border-2 px-24 mx-auto">
            <figure>
                <img
                    src={photo}
                    alt="Brand" />
            </figure>
            <div className="flex justify-between mt-12 w-full">

                <div className='justify-center pt-7'>
                    <h2 className="">{name}</h2>
                    <p>Price :{price}</p>
                    <p>Taste:{taste}</p>
                </div>


                <div className="card-actions justify-end">
                    <div className="join join-vertical pb-10 space-y-4">
                        <Link to={`/coffee/${_id}`}>
                        <button className="btn join-item">View</button>
                        </Link>
                        <Link to={`/UpdateCoffee/${_id}`}>
                            <button className="btn join-item">Update</button>
                        </Link>
                        
                        <button onClick={() => handleDelete(_id)} className="btn join-item">X</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;