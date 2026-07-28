import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider, Route } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import MainLayout from './layouts/MainLayout.jsx'
import ProductPage from './pages/ProductPage/ProductPage.jsx'
import SimpleLayout from './layouts/SimpleLayout.jsx'
import LoginPage from './pages/LoginPage/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage/RegisterPage.jsx'

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/product/:slug",
        element: <ProductPage />
      }
    ],
  },
  {
    element: <SimpleLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />      
      },
      {
        path: "/register",
        element: <RegisterPage />
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
