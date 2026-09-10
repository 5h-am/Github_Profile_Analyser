import { useLoaderData } from "react-router-dom"
import { ResponsiveContainer, Line, LineChart, Legend, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import './analysis.css'

const AnalysisPage = () => {
    return (
        <div className="analysis-page-container">
            <Analysis />
        </div>
    )
}

const Analysis = () => {
    const analysisData = useLoaderData() || {}
    const {
        contributionByWeeks = [],
        contributionsByRepo = [],
        languageInfo = []
    } = analysisData

    return (
        <>
            <WeekAnalysisGraph contributionByWeeks={contributionByWeeks} />
            <RepoAnalysisGraph contributionsByRepo={contributionsByRepo} /> 
            <LanguageAnalysisGraph languageInfo={languageInfo} />
        </>
    )
}

const RepoAnalysisGraph = ({ contributionsByRepo }) => {
    if (!contributionsByRepo || contributionsByRepo.length === 0) {
        return (
            <div className="repo-analysis-graph analysis-graph">
                <h2>Commits Per Repo</h2>
                <p className="no-data-msg">No repository commit data available for this user.</p>
            </div>
        )
    }

    const chartHeight = Math.max(320, Math.min(contributionsByRepo.length * 40, 800))

    return (
        <div className="repo-analysis-graph analysis-graph">
            <h2>Commits Per Repo</h2>
            <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={chartHeight}>
                    <BarChart layout='vertical' data={contributionsByRepo} margin={{ top: 20, right: 30, bottom: 20, left: 10 }}> 
                        <CartesianGrid stroke='#e2e8f0' strokeDasharray='4 4' />
                        <XAxis type="number" tick={{ fontSize: 12 }} />
                        <YAxis type="category" dataKey="repo" width={120} tick={{ fontSize: 12 }} />
                        <Legend align="center" />
                        <Tooltip />
                        <Bar dataKey="totalCommit" fill="#5E72E4" radius={[0, 4, 4, 0]} name="Total Commits" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

const LanguageAnalysisGraph = ({ languageInfo }) => {
    const colors = [
        "#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", 
        "#ec4899", "#06b6d4", "#f97316", "#14b8a6", "#a855f7", 
        "#6366f1", "#84cc16", "#f43f5e", "#0ea5e9", "#eab308", 
        "#d946ef", "#10b981", "#64748b", "#a16207", "#475569"
    ]

    if (!languageInfo || languageInfo.length === 0) {
        return (
            <div className="pie-chart-graph analysis-graph">
                <h2>Language Analysis</h2>
                <p className="no-data-msg">No language data available for this user.</p>
            </div>
        )
    }

    return (
        <div className="pie-chart-graph analysis-graph">
            <h2>Language Analysis</h2>
            <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={360}>
                    <PieChart>
                        <Pie
                            data={languageInfo}
                            dataKey='size'
                            nameKey='language'
                            cx="50%"
                            cy="50%"
                            outerRadius={110}
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                            {languageInfo.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={colors[index % colors.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value) => `${(value / 1024).toFixed(1)} KB`} />
                        <Legend align="center" /> 
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

const WeekAnalysisGraph = ({ contributionByWeeks }) => {
    if (!contributionByWeeks || contributionByWeeks.length === 0) {
        return (
            <div className="week-analysis-graph analysis-graph">
                <h2 className="analysis-graphs-heading">Contribution By Week</h2>
                <p className="no-data-msg">No weekly contribution data available for this user.</p>
            </div>
        )
    }

    return (
        <div className="week-analysis-graph analysis-graph">
            <h2 className="analysis-graphs-heading">Contribution By Week</h2>
            <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={320}>
                    <LineChart data={contributionByWeeks} margin={{ top: 20, right: 30, bottom: 20, left: 10 }}> 
                        <CartesianGrid stroke='#e2e8f0' strokeDasharray='4 4' />
                        <Line dataKey='weekCount' type='monotone' stroke="#5E72E4" strokeWidth={2} dot={false} name="Contributions" />
                        <XAxis dataKey='week' tick={{ fontSize: 11 }} />
                        <YAxis width={40} tick={{ fontSize: 12 }} />
                        <Legend align="center" />
                        <Tooltip />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>  
    )
}

export default AnalysisPage