import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import AuthProvider from "../src/context/AuthProvider"

ReactDOM.createRoot(document.getElementById('root')).render(
  <AuthProvider>

    <BrowserRouter basename="/tandem-admin">
      <App />
    </BrowserRouter>
  </AuthProvider>
)
