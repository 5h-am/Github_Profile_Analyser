import { useLoaderData } from "react-router-dom";
import './overview.css';


const Overview = () => {

    const {login, avatar_url, html_url, name, company, location, email, hireable, bio, public_repos, created_at, followers, following} = useLoaderData()

    return (
        <>
        <div className="overview-card">
            <div className="overview-img-block">
                <img src={avatar_url} alt="Profile Picture" />
            </div>
            <div className="overview-info">
                <h2 className="name">{name || login}</h2>
                <a href={html_url} target="_blank" rel="noopener noreferrer" className="github-link">@{login}</a>
                <p className="bio">{bio}</p>
                {created_at && <p className="created-at">{created_at.slice(0,10)}</p>}              
                {hireable ? <p className="hireable">Available for hire</p> : <p className="non-hireable">Unavailable for hire</p> }
                <div className="other-info">
                    {email && <p className="email">{email}</p>}
                    {company && <p className="company">{company}</p>}
                    {location && <p className="location">{location}</p>}             
                </div>
                <div className="info-numbers">
                    <div>
                        <p className="numbers">{public_repos}</p>
                        <p className="numbers-of">REPOS</p>
                    </div>
                    <div>
                        <p className="numbers">{followers}</p>
                        <p className="numbers-of">FOLLOWERS</p>
                    </div>
                    <div>
                        <p className="numbers">{following}</p>
                        <p className="numbers-of">FOLLOWING</p>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default Overview;

