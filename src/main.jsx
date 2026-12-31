import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Cadastro from './router/Cadastro.jsx'
import Login from './router/login.jsx'
import EsqueciSenha from './router/EsqueciSenha.jsx'

const router = createBrowserRouter([
  { path: '/', element: <Cadastro /> },
  { path: '/login', element: <Login /> },
  { path: '/EsqueciSenha', element: <EsqueciSenha />},
  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>,
)
