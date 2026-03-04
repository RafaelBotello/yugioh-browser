import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Home, { cardLoader } from './components/Home.jsx'

const routeDefinitions = createRoutesFromElements(
  <Route path='/' element={<App />}>
    <Route index element={<Home />} loader={cardLoader} />
    <Route index path='/home' element={<Home />} loader={cardLoader} />
  </Route>
)

const appRouter = createBrowserRouter(routeDefinitions);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter} />
  </StrictMode>,
)
