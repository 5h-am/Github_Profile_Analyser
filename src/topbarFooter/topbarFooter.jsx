import { Link, NavLink, Outlet, useParams, useNavigation } from "react-router-dom";
import Analytics from '../assets/analytics.svg?react';
import './topbarFooter.css';

const Layout = () => {
    const navigation = useNavigation();
    const isLoading = navigation.state === 'loading';

    return (
        <div className="layout">
            {isLoading && <div className="route-loading-bar" />}
            <Topbar />
            <div className={`outlet ${isLoading ? 'outlet-loading' : ''}`}>
                {isLoading && (
                    <div className="loading-spinner-container">
                        <div className="loading-spinner" />
                        <p>Loading GitHub data...</p>
                    </div>
                )}
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

const Topbar = () => {
    const params = useParams();
    const userName = params['userName'] || '';
    const encodedUser = encodeURIComponent(userName);

    return (
        <header className="topbar">
            <div className="topbar-block">
                <Link to='/' className="home-link">
                    <div className='main-logo'>
                        <div className='analytics-logo'>
                            <Analytics />
                        </div>
                        <h2>GitRefine</h2>
                    </div>
                </Link>
                <nav className="navigation">
                    <ul>
                        <li>
                            <NavLink
                                to={`/${encodedUser}`}
                                end
                                className={({ isActive }) => (isActive ? 'nav-link nav-link-active' : 'nav-link')}
                            >
                                OVERVIEW
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to={`/${encodedUser}/repos`}
                                className={({ isActive }) => (isActive ? 'nav-link nav-link-active' : 'nav-link')}
                            >
                                REPOSITORIES
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to={`/${encodedUser}/analytics`}
                                className={({ isActive }) => (isActive ? 'nav-link nav-link-active' : 'nav-link')}
                            >
                                ANALYTICS
                            </NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-block">
                <div className="copyright-message">
                    <p className='footer-logo'>GitRefine</p>
                    <p className='footer-copyright'>© 2026 GitRefine Analyser. Built for Technical Precision</p>
                </div>
                <div className="website-info">
                    <a href="https://docs.github.com/en/rest" target="_blank" rel="noopener noreferrer">Documentation</a>
                    <a href="https://www.githubstatus.com/" target="_blank" rel="noopener noreferrer">API Status</a>
                    <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">Privacy</a>
                </div>
            </div>             
        </footer>
    );
};

export { Layout };