import { Link, NavLink, Outlet, useParams } from "react-router-dom";
import Analytics from '../assets/analytics.svg?react';
import './topbarFooter.css';
import { useState } from "react";


const Layout = () => {

    return (
        <>
        <div className="layout">
            <Topbar/>
            <div className="outlet">
                <Outlet/>
            </div>
            <Footer/>
        </div>
        </>
    )
}

const Topbar = () => {
    const params = useParams()
    const userName = params['userName']
    const [active,setActive] = useState('OVERVIEW')

    const handleActive = (value) => {
        setActive(value)
    }



    return (
        <>
        <header className="topbar">
            <div className="topbar-block">
                <Link to='/' className="home-link">
                    <div className='main-logo'>
                        <div className='analytics-logo'>
                            <Analytics/>
                        </div>
                        <h2>GitRefine</h2>
                    </div>
                </Link>
                <nav className="navigation">
                    <ul>
                        <li><NavLink to={`/${userName}`} onClick={() => handleActive('OVERVIEW')} className={ active === 'OVERVIEW' ? 'nav-link-active' : 'nav-link'}>OVERVIEW</NavLink></li>
                        <li><NavLink to={`/${userName}/repos`} onClick={() => handleActive('REPOSITORIES')} className={ active === 'REPOSITORIES' ? 'nav-link-active' : 'nav-link'}>REPOSITORIES</NavLink></li>
                        <li><NavLink to={`/${userName}/analytics`} onClick={() => handleActive('ANALYTICS')} className={ active === 'ANALYTICS' ? 'nav-link-active' : 'nav-link'}>ANALYTICS</NavLink></li>
                    </ul>
                </nav>
            </div>
        </header>
        </>
    )
}

const Footer = () => {
    return (
        <>
        <div className="footer">
            <div className="footer-block">
                <div className="copyright-message">
                    <p className='footer-logo'>GitRefine</p>
                    <p className='footer-copyright'>© 2026 GitRefine Analyser. Built for Technical Precision</p>
                </div>
                <div className="website-info">
                    <p>Documentation</p>
                    <p>API Status</p>
                    <p>Privacy</p>
                </div>
            </div>             
        </div>
        </>
    )
}

export { Layout }