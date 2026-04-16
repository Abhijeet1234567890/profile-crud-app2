import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProfile() {

    const { id } = useParams();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const nevigation=useNavigate();
    

    useEffect(()=>{

        GetData();
    },[])

    const GetData=async()=>{

         let res= await fetch(`http://localhost:2000/viewprofile/${id}`,{

            method:"GET"
        });
        res= await res.json();
        
        setName(res.result.name);
        setEmail(res.result.email);
        setAddress(res.result.address);
        setPhone(res.result.phone);
    }

    const Update = async (e) => {
        e.preventDefault();

       


        const data = {
            name,
            email,
            phone,
            address
        };

        let result = await fetch(`http://localhost:2000/editprofile/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        result = await result.json();

        if(result)
        {

            alert("Data Is Update")
            nevigation('/profilelist')
        }
        console.log(result)
      
    };

    return (
        <>
            <h1>Edit Profile Page</h1>

            <form onSubmit={Update}>

                <input 
                    type="text" 
                    placeholder="Enter Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <br /><br />

                <input 
                    type="text" 
                    placeholder="Enter Email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <br /><br />

                <input 
                    type="text" 
                    placeholder="Enter Phone" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <br /><br />

                <input 
                    type="text" 
                    placeholder="Enter Address" 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />
                <br /><br />

                <button type="submit">Update Profile</button>
            </form>
        </>
    );
}

export default EditProfile;