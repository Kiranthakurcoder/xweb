import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import './index.css'  // ✅ Tailwind styles yahin se aate hain

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>    {/* ✅ Ye jaruri hai */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
)


