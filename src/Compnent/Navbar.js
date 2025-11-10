
import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import {  NavLink } from 'react-router-dom'
import './Navstyle.css';
function Navbar() {

    return (
        <div>
            <nav class="navbar navbar-expand-lg bg-body-tertiary">
                <div class="container-fluid">
                    <a class="navbar-brand" href="#"><span className='ps-5 Art'>Art Studio</span></a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li class="nav-item">
                                <NavLink to= '/Home'><span className='Home'>Home</span></NavLink>
                            </li>
                            <li class="nav-item">
                                <NavLink to='/Aboutme'><span className='Home'>About Me</span></NavLink>
                            </li>

                             <li class="nav-item">
                                <NavLink to='/Offer'><span className='Home'>Offer</span></NavLink>
                            </li>
                            
                            
                             <li class="nav-item">
                                <NavLink to='/Blog'><span className='Home'>Blog</span></NavLink>
                            </li>

                            
                             <li class="nav-item">
                                <NavLink to='/Contact'><span className='Home'>Contact</span></NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
