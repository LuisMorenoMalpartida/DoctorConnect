import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DashboardView from './views/DashboardView';
import PatientsView from './views/PatientsView';
import Citas from './views/Citas';
import Calification from './views/Calification';
import LoginView from './views/LoginView';
import FaceRegister from './components/FaceRegister';
import FaceLogin from './components/FaceLogin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<DashboardView />} />
        <Route path='/patients' element={<PatientsView />} />
        <Route path='/appointments' element={<Citas />} />
        <Route path='/calification' element={<Calification />} />
        <Route path='/log-in' element={<LoginView />} />
        <Route path='/face-register' element={<FaceRegister />} />
        <Route path='/log-in-face' element={<FaceLogin />} />
      </Routes>
    </Router>
  )
}

export default App;
