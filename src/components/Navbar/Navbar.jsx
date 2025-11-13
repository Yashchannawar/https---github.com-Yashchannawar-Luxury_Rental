import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { RxHamburgerMenu } from 'react-icons/rx';


const Navbar = () => {

const [navHeight, setnavHeight] = useState(false);
const navigate = useNavigate();
const gotoHome = ()=>{
    navigate("/");
};
     return (
        <>
            <nav className={navHeight ? "show nav" : "nav"}>
                <div className='logo' onClick={()=> gotoHome ()}> Luxury Rental</div>
                <ul>
                    <li>
                        <Link to="/aboutus">About us</Link>
                    </li>
                    <li>
                        <Link to="/villas">Villas</Link>
                    </li>
                    <li>
                        <Link to="/contact">Contact </Link>
                    </li>
                </ul>
                <RxHamburgerMenu className='hamburger' onClick= {()=> setnavHeight(!navHeight) }/>
            </nav>
        </>
    )
}

export default Navbar