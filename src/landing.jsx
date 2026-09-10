import Analytics from './assets/analytics.svg?react';
import Person from './assets/person.svg?react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
    const navigate = useNavigate()

    const [searchTerm,setSearchTerm] = useState('');
    const [notFound,setNotFound] = useState(false);


    const handleSearchTerm = (e) => {
        setSearchTerm(e.target.value)
    }

    const handleUsernameSearch = async (e) => {
        try {
            e.stopPropagation()
            let response = await fetch(`/api/user?username=${encodeURIComponent(searchTerm.trim())}`)   
            if (response.status === 404) {
                setNotFound(true)
                setSearchTerm('')
            } else if (response.ok) {
                setNotFound(false)
                navigate(`/${encodeURIComponent(searchTerm.trim())}`)
            } else {
                setNotFound(true)
            }
        } catch (err) {
            console.log('Error : ' + err)
        }
        

    }
    

    return (
        <>
        <LandingTopbar/>
        <LandingMiddle handleSearchTerm={handleSearchTerm} handleUsernameSearch={handleUsernameSearch} notFound={notFound} searchTerm={searchTerm}/>
        <LandingBottom/>
        </>
    )
}

const LandingTopbar = () => {
    return (
        <>
        <div className='landing-topbar'>
            <div className='landing-main-logo'>
                <div className='landing-analytics-logo'>
                    <Analytics/>
                </div>
                <h2>GitRefine</h2>
            </div>
        </div>
        </>
    )

}

const LandingMiddle = ({ handleSearchTerm, handleUsernameSearch, notFound, searchTerm }) => {
    return (
        <>
        <div className="landing-middle">
            <h1>GitRefine</h1>
            <p>Enter a github username to begin a deep-dive analysis</p>
            <div className="input-box">
                <div className="person-logo">
                    <Person/> 
                </div>
                <input type="text" onChange={handleSearchTerm} value={searchTerm} className='username-input' />
                <button className='analyse-btn' onClick={handleUsernameSearch} disabled={!searchTerm}>ANALYSE</button>                   
            </div>
            {notFound &&  <p className='error-404'>User not found</p>} 
            <div className="languages-box">
                <p>React</p>
                <p>Express</p>
                <p>TypeScript</p>
                <p>Python</p>
            </div>
        </div>
        </>
    )
}

const LandingBottom = () => {
    return (
        <>
        <div className="landing-bottom">
            <div className='landing-bottom-content'>
                <p className='copyright-name'>© 2026 GitRefine Analyser. Built for Technical Precision</p>
                <div className="info-routes">
                    <p>Documentation</p>
                    <p>API Status</p>
                    <p>Privacy</p>
                </div>
                <p className='landing-bottom-logo'>GitRefine</p>
            </div>
        </div>
        </>
    )
}

export default Landing;