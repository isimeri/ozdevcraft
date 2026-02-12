import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import PortfolioPage from './components/PortfolioPage';
import ProjectPage from './components/ProjectPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import AdminLoginPage from './components/AdminLoginPage';
import AdminHomePage from './components/AdminHomePage';
import ErrorPage from './components/ErrorPage';
import AdminProjectsPage from './components/AdminProjectsPage';
import AdminCreateProjectPage from './components/AdminCreateProjectPage';
import AdminProjectPage from './components/AdminProjectPage';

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
        <Route path='/login' element={<AdminLoginPage />} ></Route>
        <Route path='/admin/home' element={<AdminHomePage />} ></Route>
        <Route path='/admin/projects' element={<AdminProjectsPage />} ></Route>
        <Route path='/admin/projects/:id' element={<AdminProjectPage />} ></Route>
        <Route path='/admin/projects/create' element={<AdminCreateProjectPage />} ></Route>
        <Route path='/admin/projects/:id/edit' element={<AdminCreateProjectPage />} ></Route>
        <Route path='/*' element={<ErrorPage />} ></Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
