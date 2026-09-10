

const githubApi = import.meta.env.VITE_GITHUB_BASIC_API;
const githubGraphQlApi = import.meta.env.VITE_GITHUB_GRAPHQL_API;
const accessToken = import.meta.env.GITHUB_ACCESS_TOKEN || import.meta.env.VITE_GITHUB_ACCESS_TOKEN

const basicInfoLoader = async({ params }) => {
    const userName = params['userName'];
    let response = await fetch(githubApi + `/${userName}`)
    return response;
}

const repoInfoLoader = async({ params }) => {
    const userName = params['userName'];
    const query = `
query {
  user(login: "${userName}") {
    repositories(
      first: 20
      orderBy: {
        field: UPDATED_AT
        direction: DESC
      }
    ) {
      nodes {
        name
        description
        createdAt
        updatedAt
        url

        stargazerCount
        forkCount

        primaryLanguage {
          name
        }


        pullRequests {
          totalCount
        }
      }
    }
  }
}
`;

    const response = await fetch(`${githubGraphQlApi}`, {
    method: "POST",
    headers: {
        "Authorization": `Bearer ${accessToken}`,
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ query })
    });

    return response;
}


const contributionsByDay = (totalData) => {

	const weeks = totalData['data']['user']['contributionsCollection']['contributionCalendar']['weeks']
	const contributionByDate = weeks.reduce((acc,cur) => {
		const currentDates = cur['contributionDays']
		return [...acc, ...currentDates]	
	}, [])

	return contributionByDate
}

const contributionByWeeks = (totalData) => {
	const weeks = totalData['data']['user']['contributionsCollection']['contributionCalendar']['weeks']
	const dataPerWeek = weeks.map((week,index) => {
		const weekContributions = week['contributionDays'].reduce((acc,cur) => {
			return acc + cur['contributionCount']
		},0)
		return {week: `week${index+1}`, weekCount: weekContributions}

	})
	
	return dataPerWeek
}

const contributionsByRepo = (totalData) => {
	const contributionsByRepositories = totalData['data']['user']['contributionsCollection']['commitContributionsByRepository']
	const contributionsDataPerRepository = contributionsByRepositories.map(i => {
		const repoName = i['repository']['name']
		const totalCommitCount = i['contributions']['totalCount']
		return {repo:repoName, totalCommit:totalCommitCount}
	})

	return contributionsDataPerRepository

}

const languageInfoCleaner = (info) => {
	const languages = info.map(i => {
		const language = i['language']
		return language
	})
	const allLanguages = [...new Set(languages)]

	const cleanedLanguageData = []

	for (let i = 0; i<allLanguages.length; i++) {
		let size = 0;
		for (let j = 0; j<info.length; j++){
			if ( info[j]['language'] === allLanguages[i]) {
				size += info[j]['size']		
			}
		}
		cleanedLanguageData.push({language: allLanguages[i], size: size })
	}

	return cleanedLanguageData
	
}

const languageInfo = (totalData) => {
	const nodes = totalData['data']['user']['repositories']['nodes']
	const totalLanguageData = nodes.reduce((acc, cur) => {
		const languageEdges = cur['languages']['edges']
		const languagesPerRepo = languageEdges.map(i => {
			const language = i['node']['name']
			const size = i['size']
			return {language:language, size:size}
		})
		return [...acc,...languagesPerRepo]
	},[])

	const cleanData = languageInfoCleaner(totalLanguageData)
	return cleanData


}


const analysisInfoLoader = async({ params }) => {
	const userName = params['userName']
	const query = `
query {
  user(login: "${userName}") {

    contributionsCollection {

      contributionCalendar {
        totalContributions

        weeks {
          contributionDays {
            date
            contributionCount
          }
        }
      }

      commitContributionsByRepository {
        repository {
          name
        }

        contributions {
          totalCount
        }
      }
    }

    repositories(
      first: 100
      ownerAffiliations: OWNER
      isFork: false
    ) {
      nodes {
        name

        languages(first: 10) {
          edges {
            size

            node {
              name
            }
          }
        }
      }
    }
  }
}
`;

	const response = await fetch(`${githubGraphQlApi}`, {
    method: "POST",
    headers: {
        "Authorization": `Bearer ${accessToken}`,
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ query })
    });


	const data = await response.json()
	const contributionDateData = contributionsByDay(data)
	const contributionWeeksData = contributionByWeeks(data)
	const contributionsRepoData = contributionsByRepo(data)
	const languageData = languageInfo(data)

	const analysisData = {
		contributionByDate: contributionDateData,
		contributionByWeeks: contributionWeeksData,
		contributionsByRepo: contributionsRepoData,
		languageInfo: languageData
	}

    return analysisData;
}



export { basicInfoLoader , repoInfoLoader, analysisInfoLoader }