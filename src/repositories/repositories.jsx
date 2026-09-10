import { useLoaderData } from "react-router-dom"
import { useState } from "react"
import './repositories.css'
import Close from './../assets/close.svg?react'


const Repos = () => {
    const data = useLoaderData()
    const reposList = data?.repositories || data?.data?.user?.repositories?.nodes || []
    const [repoInfo,setRepoInfo] = useState({info : {}})
    const [showMoreInfo, setShowMoreInfo] = useState(false)

    const handleRepoClick = (data) => {
        setRepoInfo(previous => {
            return {
                ...previous,
                info: data
            }
        })
        setShowMoreInfo(true)

    }

    const handleClose = () => {
        setShowMoreInfo(false)
    }


    return (
        <>
        <div className="repos-block">
            { showMoreInfo && <div className="more-info-block">
                <Close onClick={handleClose} className='close-logo'/>
                <MoreInfo repoInfo={repoInfo} />
            </div>}
            {reposList.map(i => {
                const {name, updatedAt, description, primaryLanguage} = i
                const mainLanguage = primaryLanguage?.name
                return (
                    <div className="repo-blocks" onClick={() => handleRepoClick(i)} key={name}>
                        <h3>{name}</h3>
                        {description ? <p>{description}</p> : <p>No description available for this repo</p>}
                        <div className="repo-blocks-bottom">
                            <p>{mainLanguage}</p>
                            <p>{updatedAt.slice(0,10)}</p>
                        </div>
                    </div>
                )
            })}
        </div>    
        </>
    )
}

const MoreInfo = ({ repoInfo }) => {
    console.log(repoInfo)
    const {name, createdAt, updatedAt, description, url, stargazerCount, forkCount, primaryLanguage, pullRequests: { totalCount }} = repoInfo['info']
    const mainLanguage = primaryLanguage?.name
    return (
        <>
            <h3>{name}</h3>
            {description ? <p>{description}</p> : <p>No description availabe for this repo</p>}
            <p>Created : {createdAt.slice(0,10)}</p>
            <p>Last Update : {updatedAt.slice(0,10)}</p>
            <p>Language : {mainLanguage === undefined ? "Unknown": mainLanguage}</p>
            <div className="more-info-numbers-info">
                <div>
                    <p className="nums">{forkCount}</p>
                    <p className="nums-of">Fork</p>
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
            <div className="visit-repo-block">
                <a href={url} className="visit-repo">Visit Repo</a>
            </div>
        </>
    )


}

export default Repos