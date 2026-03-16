import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import Home from './pages/Home.jsx';
import Evisa from './pages/Evisa.jsx';
import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext'; // Adjust path as needed

function App() {
  const [count, setCount] = useState(0);

  return (
    <LanguageProvider>
      <div className="App">
        
        <Routes>
          <Route path="/evisa" element={<Evisa />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </LanguageProvider>
  );
}

export default App;