import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#06182e',
          color: '#fff',
          borderRadius: '12px',
          padding: '14px 18px',
          fontFamily: 'Outfit, sans-serif',
          fontSize: '14px',
          border: '1px solid #0ea5c9',
        },
        success: {
          iconTheme: { primary: '#f0b429', secondary: '#06182e' },
        },
        error: {
          iconTheme: { primary: '#ef4444', secondary: '#fff' },
        },
      }}
    />
  </React.StrictMode>,
)
