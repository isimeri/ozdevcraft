import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import PortfolioPage from './components/PortfolioPage';
import ProjectPage from './components/ProjectPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import './App.css';

function App() {
  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage />} ></Route>
        <Route path='/projects' element={<PortfolioPage />} ></Route>
        <Route path='/projects/:id' element={<ProjectPage />} ></Route>
        <Route path='/about' element={<AboutPage />} ></Route>
        <Route path='/contact' element={<ContactPage />} ></Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
