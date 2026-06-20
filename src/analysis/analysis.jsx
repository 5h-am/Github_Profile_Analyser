import { useLoaderData } from "react-router-dom"
import { Line, LineChart, Legend, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import './analysis.css'


const AnalysisPage = () => {
    return (
        <>
        <Analysis/>
        </>
    )
}


const Analysis = () => {

    const analysisData = useLoaderData()
    const {contributionByWeeks, contributionsByRepo, languageInfo} = analysisData


    return (
        <>
        <WeekAnalysisGraph contributionByWeeks={contributionByWeeks} />
        <RepoAnalysisGraph contributionsByRepo={contributionsByRepo}/> 
        <LanguageAnalysisGraph languageInfo={languageInfo} />
        </>
    )

}

const RepoAnalysisGraph = ({ contributionsByRepo }) => {
    return (
        <>
        <div className="repo-analysis-graph analysis-graph">
            <h2>Commits Per Repo</h2>
            <BarChart layout='vertical' style={{ width: "60%", aspectRatio:1.618, marginInline:'auto'}} data={contributionsByRepo} margin={{top: 20, right: 20, bottom: 40, left:0}}> 
                    <CartesianGrid stroke='#aaa' strokeDasharray='4 4'/>
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="repo"width={200}/>
                    <Legend align="right"/>
                    <Tooltip/>
                    <Bar dataKey="totalCommit" fill="#8884d8"/>
            </BarChart>
        </div>
        
        </>
    )
}

const LanguageAnalysisGraph = ({ languageInfo }) => {

    const colors = [
  "#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", 
  "#ec4899", "#06b6d4", "#f97316", "#14b8a6", "#a855f7", 
  "#6366f1", "#84cc16", "#f43f5e", "#0ea5e9", "#eab308", 
  "#d946ef", "#10b981", "#64748b", "#a16207", "#475569"
]


    return (
        <>
        <div className="pie-chart-graph analysis-graph">
            <h2>Language Analysis</h2>
            <PieChart width={500} height={500} style={{ marginInline: "auto"}}>
            <Pie data={languageInfo} dataKey='size' nameKey='language' outerRadius={150} label >
            {languageInfo.map((entry, index) => (
                <Cell
                    key={`cell-${index}`}
                    fill={colors[index % colors.length]}
                />
            ))}
            </Pie>
            <Tooltip/>
            <Legend/> 
            </PieChart>
        </div>
        </>
    )
}

const WeekAnalysisGraph = ({ contributionByWeeks }) => {
    return (
        <>
        <div className="week-analysis-graph analysis-graph">
            <h2 className="analysis-graphs-heading">Contribution By Week</h2>
            <LineChart style={{ width: "50%", aspectRatio:1.618, marginInline:'auto'}} responsive data={contributionByWeeks} margin={{top: 20, right: 20, bottom: 40, left:0}}> 
                <CartesianGrid stroke='#aaa' strokeDasharray='4 4'/>
                <Line dataKey='weekCount' type='monotone' stroke="#5E72E4" strokeWidth={1} name="Contributions By Week" />
                <XAxis dataKey='week' />
                <YAxis width="auto" label={{ value: 'Contributions', position: 'insideLeft', angle: -90 }} />
                <Legend align="right"/>
                <Tooltip/>
            </LineChart>
        </div>  
        </>
    )
}


export default AnalysisPage