import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import EditorContainer from './components/editor';
import BtnDownload from './components/download-btn';
import './tailwind.css';
import './App.css';

createRoot(document.querySelector('body')!).render(
  <StrictMode>
    <EditorContainer/>
    <BtnDownload/>
  </StrictMode>,
);