import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DashboardView from './views/DashboardView';
import Patients from './views/Patients';
import Citas from './views/Citas';
import Calification from './views/Calification';
import ResenasView from './views/ResenasView';


function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<DashboardView />} />
        <Route path='/patients' element={<Patients />} />
        <Route path='/appointments' element={<Citas />} />
        <Route path='/calification' element={<Calification />} />
        <Route path='/resenas' element={<ResenasView />} />
         
      </Routes>
    </Router>
  )
}

export default App;
