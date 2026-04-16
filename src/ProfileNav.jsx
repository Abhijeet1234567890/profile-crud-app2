import React from "react";
import { Link } from "react-router-dom";
import './ProfileNav.css';

function ProfileNav() {
    return (
        <>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/addprofile">AddProfile</Link></li>
                <li><Link to="/profilelist">ProfileList</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
        </>
    );
}

export default ProfileNav;