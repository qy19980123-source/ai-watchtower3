import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // 可选，可以先创建空文件
import App from '../App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);