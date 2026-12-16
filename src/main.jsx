import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FirebaseUIProvider } from '@firebase-oss/ui-react';
import { app, ui } from './adapters/firebase.js';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FirebaseUIProvider ui={ui}><App /></FirebaseUIProvider>
  </StrictMode>,
)
