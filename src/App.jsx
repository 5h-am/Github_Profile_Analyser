import Landing from './landing';
import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Overview from './overview/overview.jsx';
import Repos from './repositories/repositories.jsx';
import AnalysisPage from './analysis/analysis.jsx';
import { Layout } from './topbarFooter/topbarFooter.jsx';
import { basicInfoLoader, repoInfoLoader, analysisInfoLoader } from './loader.js';

const router = createBrowserRouter([
  {path: '/', element:<Landing/>},
  {path:'/:userName', element:<Layout/>,
    children:[
      {index:true, element:<Overview/>,loader:basicInfoLoader},
      {path:'/:userName/repos', element:<Repos/>, loader:repoInfoLoader},
      {path:'/:userName/analytics', element:<AnalysisPage/> , loader:analysisInfoLoader}
    ],
  },
])



function App() {

  return (
    <>

    <RouterProvider router={router}/>

    </>
  )
}

export default App
