import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "@fortawesome/fontawesome-free/css/all.min.css";
import ContextProvider from './context/GlobalContext.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContextProvider>
      <App />
    </ContextProvider>
  </StrictMode>,
)

/* 
Orignal Website: https://mypb.co.in/
Reference Website: https://www.smartfish.co.in/portfolio/mypb/
*/