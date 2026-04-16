import React, { useState } from "react";

import './AddProfile.css'
function AddProfile()
{

    const [name,setname]=useState("");
    const [email,setemail]=useState("");
    const [phone,setphone]=useState("");
    const [address,setaddress]=useState("");

    const AddData=async(e)=>{
       
        /*After Form Submiting does not reffresh */
        e.preventDefault();


        //  frontend Regex
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const phoneRegex = /^[6-9]\d{9}$/;

        //  frontend Validation
        if(!name || !email || !phone || !address)
        {
            alert("All fields are required");
            return;
        }

        if(!emailRegex.test(email))
        {
            alert("Invalid Email");
            return;
        }

        if(!phoneRegex.test(phone))
        {
            alert("Invalid Phone Number");
            return;
        }
        const data={

            name,
            email,
            phone,
            address
        }

        /* Calling API using Fetch Method */
        let result= await fetch(`http://localhost:2000/addprofile`,{

            method:"POST",
            headers:{

                "Content-type":"application/json",
            },
            body:JSON.stringify(data)
        });

        result=await result.json();
        console.log(result.profile);

        if(result)
        {

            alert("Profile Will be Added");
        }
    }
    return(

        <>
        
        <h1>Add Profile Page</h1>

        <form onSubmit={AddData}>
          
          <input type="text" name="name" id="" placeholder="Enter Name" onChange={(e)=>setname(e.target.value)} />
          <br />
          <br />
          <input type="text" name="email" id="" placeholder="Enter Email"  onChange={(e)=>setemail(e.target.value)}/>
          <br />
          <br />
          <input type="text" name="phone" id="" placeholder="Enter Phone No"  onChange={(e)=>setphone(e.target.value)}/>
          <br />
          <br />
          <input type="text" name="address" id="" placeholder="Enter Address"  onChange={(e)=>setaddress(e.target.value)} />
          <br />
          <br />
          <button>AddProfile</button>

        </form>
        </>
    )
}

export default AddProfile;