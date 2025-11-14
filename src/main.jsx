import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { SolanaProvider } from '../utils/SolProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SolanaProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </SolanaProvider>
  </StrictMode>,
)
