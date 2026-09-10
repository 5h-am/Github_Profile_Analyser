import Analytics from './assets/analytics.svg?react';
import Person from './assets/person.svg?react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    const handleSearchTerm = (e) => {
        setSearchTerm(e.target.value);
        if (errorMessage) {
            setErrorMessage('');
        }
    };

    const handleUsernameSearch = async (e) => {
        if (e) e.preventDefault();
        const trimmed = searchTerm.trim();
        if (!trimmed) {
            setErrorMessage('Please enter a valid GitHub username.');
            return;
        }

        setIsSearching(true);
        setErrorMessage('');

        try {
            const response = await fetch(`/api/user?username=${encodeURIComponent(trimmed)}`);
            if (response.status === 404) {
                setErrorMessage(`User "${trimmed}" was not found on GitHub.`);
            } else if (response.status === 403 || response.status === 429) {
                setErrorMessage('GitHub API rate limit exceeded. Please try again in a few minutes.');
            } else if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                setErrorMessage(errData.error || 'Failed to fetch user data. Please try again.');
            } else {
                navigate(`/${encodeURIComponent(trimmed)}`);
            }
        } catch (err) {
            console.error('Search error:', err);
            setErrorMessage('Network error occurred. Please check your internet connection.');
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <div className="landing-page">
            <LandingTopbar />
            <LandingMiddle
                handleSearchTerm={handleSearchTerm}
                handleUsernameSearch={handleUsernameSearch}
                errorMessage={errorMessage}
                searchTerm={searchTerm}
                isSearching={isSearching}
            />
            <LandingBottom />
        </div>
    );
};

const LandingTopbar = () => {
    return (
        <div className='landing-topbar'>
            <div className='landing-main-logo'>
                <div className='landing-analytics-logo'>
                    <Analytics />
                </div>
                <h2>GitRefine</h2>
            </div>
        </div>
    );
};

const LandingMiddle = ({ handleSearchTerm, handleUsernameSearch, errorMessage, searchTerm, isSearching }) => {
    const isBlank = !searchTerm.trim();

    return (
        <div className="landing-middle">
            <h1>GitRefine</h1>
            <p>Enter a GitHub username to begin a deep-dive analysis</p>
            <form onSubmit={handleUsernameSearch} className="search-form">
                <div className="input-box">
                    <div className="person-logo">
                        <Person />
                    </div>
                    <input
                        type="text"
                        onChange={handleSearchTerm}
                        value={searchTerm}
                        className='username-input'
                        placeholder='Enter username...'
                        autoComplete='off'
                        spellCheck='false'
                    />
                    <button
                        type="submit"
                        className='analyse-btn'
                        disabled={isBlank || isSearching}
                    >
                        {isSearching ? 'ANALYSING...' : 'ANALYSE'}
                    </button>
                </div>
            </form>
            {errorMessage && <p className='error-badge'>{errorMessage}</p>}
            <div className="languages-box">
                <p>React</p>
                <p>Express</p>
                <p>TypeScript</p>
                <p>Python</p>
            </div>
        </div>
    );
};

const LandingBottom = () => {
    return (
        <div className="landing-bottom">
            <div className='landing-bottom-content'>
                <p className='copyright-name'>© 2026 GitRefine Analyser. Built for Technical Precision</p>
                <div className="info-routes">
                    <a href="https://docs.github.com/en/rest" target="_blank" rel="noopener noreferrer">Documentation</a>
                    <a href="https://www.githubstatus.com/" target="_blank" rel="noopener noreferrer">API Status</a>
                    <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">Privacy</a>
                </div>
                <p className='landing-bottom-logo'>GitRefine</p>
            </div>
        </div>
    );
};

export default Landing;