import React from 'react';
import { ScheduleView } from './components/ScheduleView';
import './styles/global.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🏥 Hospital Scheduling System</h1>
        <p>Internal appointment management for medical staff</p>
      </header>
      <main className="app-main">
        <ScheduleView />
      </main>
    </div>
  );
}

export default App;
