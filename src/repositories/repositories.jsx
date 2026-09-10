import { useLoaderData } from "react-router-dom"
import { useState } from "react"
import './repositories.css'
import Close from './../assets/close.svg?react'

const Repos = () => {
    const data = useLoaderData()
    const reposList = data?.repositories || data?.data?.user?.repositories?.nodes || []
    const [repoInfo, setRepoInfo] = useState({ info: {} })
    const [showMoreInfo, setShowMoreInfo] = useState(false)

    const handleRepoClick = (data) => {
        setRepoInfo({ info: data })
        setShowMoreInfo(true)
    }

    const handleClose = () => {
        setShowMoreInfo(false)
    }

    if (!reposList || reposList.length === 0) {
        return (
            <div className="repos-empty-state">
                <p>No public repositories found for this user.</p>
            </div>
        )
    }

    return (
        <>
            {showMoreInfo && (
                <div className="modal-backdrop" onClick={handleClose}>
                    <div className="more-info-block" onClick={(e) => e.stopPropagation()}>
                        <button className="close-btn" onClick={handleClose} aria-label="Close modal">
                            <Close className='close-logo' />
                        </button>
                        <MoreInfo repoInfo={repoInfo} />
                    </div>
                </div>
            )}
            <div className="repos-block">
                {reposList.map(i => {
                    const { name, updatedAt, description, primaryLanguage } = i
                    const mainLanguage = primaryLanguage?.name
                    return (
                        <div className="repo-blocks" onClick={() => handleRepoClick(i)} key={name}>
                            <h3>{name}</h3>
                            <p className="repo-description">
                                {description ? description : 'No description available for this repo'}
                            </p>
                            <div className="repo-blocks-bottom">
                                <span className="repo-lang-badge">{mainLanguage || 'Unknown'}</span>
                                <span className="repo-date">{updatedAt ? updatedAt.slice(0, 10) : ''}</span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}

const MoreInfo = ({ repoInfo }) => {
    const info = repoInfo?.info || {}
    const {
        name,
        createdAt,
        updatedAt,
        description,
        url,
        stargazerCount = 0,
        forkCount = 0,
        primaryLanguage,
        pullRequests
    } = info
    const mainLanguage = primaryLanguage?.name || 'Unknown'
    const totalCount = pullRequests?.totalCount || 0

    return (
        <div className="more-info-content">
            <h3>{name}</h3>
            <p className="more-info-desc">
                {description ? description : 'No description available for this repo'}
            </p>
            <div className="more-info-dates">
                <p><strong>Created:</strong> {createdAt ? createdAt.slice(0, 10) : 'N/A'}</p>
                <p><strong>Last Update:</strong> {updatedAt ? updatedAt.slice(0, 10) : 'N/A'}</p>
                <p><strong>Language:</strong> {mainLanguage}</p>
            </div>
            <div className="more-info-numbers-info">
                <div>
                    <p className="nums">{forkCount}</p>
                    <p className="nums-of">Forks</p>
                </div>
                <div>
                    <p className="nums">{stargazerCount}</p>
                    <p className="nums-of">Stars</p>
                </div>
                <div>
                    <p className="nums">{totalCount}</p>
                    <p className="nums-of">Pull Requests</p>
                </div>
            </div>
            {url && (
                <div className="visit-repo-block">
                    <a href={url} target="_blank" rel="noopener noreferrer" className="visit-repo">
                        Visit Repo
                    </a>
                </div>
            )}
        </div>
    )
}

export default Repos