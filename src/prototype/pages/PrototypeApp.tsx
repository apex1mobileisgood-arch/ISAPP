import { Routes, Route } from 'react-router-dom';
import PrototypeNav from '../components/PrototypeNav';
import Dashboard from './Dashboard';
import Expenses from './Expenses';
import Goals from './Goals';
import Tips from './Tips';
import Achievements from './Achievements';
import './PrototypeApp.css';

const PrototypeApp = () => {
  return (
    <div className="prototype-app">
      <main className="prototype-main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/achievements" element={<Achievements />} />
        </Routes>
      </main>
      <PrototypeNav />
    </div>
  );
};

export default PrototypeApp;
