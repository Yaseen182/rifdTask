import React, { useState, useEffect } from 'react';
import KanbanBoard from './components/KanbanBoard';
import './styles/App.css';

const App: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="app loading">Loading...</div>;
  }

  return (
    <div className="app">
      <KanbanBoard />
    </div>
  );
};

export default App;
