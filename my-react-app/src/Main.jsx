import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { Mainpage } from './ShoppingFolder/Pages/Mainpage';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Mainpage />

  </React.StrictMode>
);