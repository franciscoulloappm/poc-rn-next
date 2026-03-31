import './styles.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Calculator from './components/Calculator';

const root = createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <StrictMode>
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-2 text-gray-900">
        Points Calculator
      </h1>
      <p className="text-center text-gray-600 mb-12">Module Federation POC</p>
      <Calculator />
    </div>
  </StrictMode>
);