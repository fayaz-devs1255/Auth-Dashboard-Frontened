
import {BrowserRouter} from 'react-router-dom'  ;
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from 'react-redux'
import {store , persistor} from './store/store.js'
import { PersistGate } from 'redux-persist/integration/react';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>

  <PersistGate loading={<h1>Loading...</h1>} persistor={persistor} >

    <BrowserRouter> 
    <App />
    </BrowserRouter>

</PersistGate>

  </Provider>
)
