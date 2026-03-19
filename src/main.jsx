import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

const AUTO_HEAL_INGEST_URL = 'https://qaapp.gtmsprouts.ai/api/v1/auto-heal/ingest'
const AUTO_HEAL_API_KEY = 'ah_yBWBYKYP4eoqA6H_aBZuj6HM5SkbwdMkf4XJBcrjrZ0';

const sendAutoHealError = (stackTrace) => {
  fetch(AUTO_HEAL_INGEST_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      apiKey: AUTO_HEAL_API_KEY,
      stackTrace,
      metadata: {
        repo_name: 'sougatasprouts/Auto-heal-test',
        branch: 'main',
      },
    }),
    keepalive: true,
  }).catch(() => {
const shouldTriggerAutoHealTestError =
  new URLSearchParams(window.location.search).get('autoHealTestError') === '1'

// Disabled auto-heal test error throwing
if (shouldTriggerAutoHealTestError) {
  // setTimeout(() => {
  //   throw new Error('Auto-heal test runtime error')
  // }, 0)
}
    event.error?.stack || event.error?.message || event.message || 'Unknown window error'
  sendAutoHealError(stackTrace)
})

const shouldTriggerAutoHealTestError =
  new URLSearchParams(window.location.search).get('autoHealTestError') === '1'

if (shouldTriggerAutoHealTestError) {
  setTimeout(() => {
    throw new Error('Auto-heal test runtime error')
  }, 0)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
