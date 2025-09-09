import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import EditorContainer from './components/editor';
import './tailwind.css';

createRoot(document.querySelector('body')!).render(
  <StrictMode>
    <EditorContainer/>
  </StrictMode>,
);