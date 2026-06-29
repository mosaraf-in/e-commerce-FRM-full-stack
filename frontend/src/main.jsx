import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { store } from './redux/store'
import { Provider } from 'react-redux'
import MainContext from './context/MainContext.jsx'
import {ToastContainer} from  'react-toastify'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Provider store={store}>
      <MainContext>
        <ToastContainer/>
        <App />
      </MainContext>
    </Provider>
    </BrowserRouter>
  </StrictMode>,
)
