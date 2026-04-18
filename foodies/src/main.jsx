import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';  // Import BrowserRouter here
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import './index.css'
import App from './App.jsx'
import { StoreContextProvider } from './context/Storecontext.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <StoreContextProvider>
    <App />
  </StoreContextProvider>
  </BrowserRouter>
)
