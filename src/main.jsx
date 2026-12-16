import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import '../client/src/styles/material.min.css';
import '../client/src/styles/bootstrap.min.css';
import '../client/src/styles/fonts.css';
import '../client/src/styles/brands.min.css';
import '../client/src/index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<HashRouter><App /></HashRouter>);
