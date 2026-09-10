import Landing from './landing';
import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Overview from './overview/overview.jsx';
import Repos from './repositories/repositories.jsx';
import AnalysisPage from './analysis/analysis.jsx';
import { Layout } from './topbarFooter/topbarFooter.jsx';
import { basicInfoLoader, repoInfoLoader, analysisInfoLoader } from './loader.js';

import ErrorBoundary from './components/ErrorBoundary.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: '/:userName',
    element: <Layout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <Overview />, loader: basicInfoLoader, errorElement: <ErrorBoundary /> },
      { path: '/:userName/repos', element: <Repos />, loader: repoInfoLoader, errorElement: <ErrorBoundary /> },
      { path: '/:userName/analytics', element: <AnalysisPage />, loader: analysisInfoLoader, errorElement: <ErrorBoundary /> },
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
