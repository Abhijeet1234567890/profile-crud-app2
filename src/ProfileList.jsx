import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import './ProfileList.css'
function ProfileList() {

    const [data, setdata] = useState([]);

    useEffect(() => {
        Getdata();
       
    }, []);

    async function Getdata() {
        
            let result = await fetch("http://localhost:2000/getprofile", {
                method: "GET"
            });

            result = await result.json();
            setdata(result.result );
       
    }

    const Delete=async(id)=>{

        let result= await fetch(`http://localhost:2000/deleteprofile/${id}`,{

            method:"DELETE"
        });
        result= await result.json();
        console.log(result);
    Getdata()
    } 

    return (
        <>
            <h1>Profile List Page</h1>

            <table border="1">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {data.length > 0 ? (
                        data.map((i) => (
                            <tr key={i._id}>
                                <td>{i.name}</td>
                                <td>{i.email}</td>
                                <td>{i.phone}</td>
                                <td>{i.address}</td>
                                <td><Link to={`/viewprofile/${i._id}`}>View</Link></td>
                                <td><button onClick={()=>Delete(i._id)}>Delete</button></td>
                                <td><Link to={`/editprofile/${i._id}`}>Edit</Link></td>
                            </tr>
                        ))
                    ) : null}
                </tbody>
            </table>
        </>
    );
}

export default ProfileList;