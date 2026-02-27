import React from 'react';
import { createRoot } from 'react-dom/client';
import AdminPage from './pages/admin/index';
import './styles/globals.css';

const root = createRoot(document.getElementById('root')!);
root.render(<AdminPage />);
