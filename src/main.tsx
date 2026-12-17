import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createRoutesFromElements,createBrowserRouter, RouterProvider,Route} from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import About from './Pages/About.tsx'
import Home from './Pages/Home.tsx'
const routes = createRoutesFromElements(
  <> 
  
   <Route path="/" element={<App />}>
      <Route index element={<Home/>} />
      <Route path="about" element={<About />} />
    </Route>
    </>   
   
  )

const router = createBrowserRouter(routes,{
  basename: "/",
})


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router ={router}/>
  </StrictMode>,
)
