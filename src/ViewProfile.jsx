import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import './ViewProfile.css'

function ViewProfile() {

    const [data, setdata] = useState(null);
    const nevigation= useNavigate();

    const { id } = useParams();


    useEffect(() => {
        Getdata();
    }, [id]);

    const Getdata = async () => {
        let result = await fetch(`http://localhost:2000/viewprofile/${id}`, {
                method: "GET"
            });

            result = await result.json();

            // assuming result.result is array

            if(result)
            {
            setdata(result.result);

            console.log(result.result);
           
            }
    };


    return (
        <>
            <h1>View Profile Page</h1>

            {
                data ? (
                    <div id="hero">
                        <h2>Name: {data.name}</h2>
                        <h2>Email: {data.email}</h2>
                        <h2>Phone: {data.phone}</h2>
                        <h2>Address: {data.address}</h2>
                        <br />
                        <button onClick={()=> nevigation("/profilelist")}>Back</button>
                        <br />
                        <br />
                    </div>
                ) : (
                    <h2>Loading...</h2>
                )
            }
        </>
    );
}

export default ViewProfile;