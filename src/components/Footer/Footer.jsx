import React from 'react'
import {Link , useLocation} from "react-router-dom";

const Footer = () => {
    const location = useLocation();
    const isHomePage = location.pathname === '/'
  return (
    <>

<footer className=
{
    isHomePage ? "homePage_footer otherPage_footer" : "otherPage_footer"
}>
<div className="container">
    <h4>LUXURY RENTALS</h4>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores, ducimus. Commodi consequuntur nam fuga expedita ex sit! Ipsa, sapiente consequuntur.</p>
    <ul>
        <li>
           <Link to={'/'}>Home</Link>
        </li>
         <li>
           <Link to={'/termsandconditions'}>Terms And Conditions </Link>
        </li>
         <li>
           <Link to={'/contact'}>Contact</Link>
        </li>
    </ul>
</div>

<div className="container">
    <h4>Connect with us</h4>
    <p>+91 7083263502</p>
    <p>yash@gmail.com</p>
    <p> © All Rights Reserved By CodeWithYash!</p>
</div>

</footer>


    </>
  )
}

export default Footer