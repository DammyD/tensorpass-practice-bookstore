import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';

const client = new AiConnect({ siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY });
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <AiConnectProvider client={client}>
  <App />
</AiConnectProvider>
  </StrictMode>,
)
