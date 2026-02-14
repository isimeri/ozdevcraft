import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './ThemeContext';
import HomePage from './components/public/HomePage';
import ProjectsPage from './components/public/ProjectsPage';
import ProjectPage from './components/public/ProjectPage';
import AdminLoginPage from './components/admin/AdminLoginPage';
import AdminHomePage from './components/admin/AdminHomePage';
import ErrorPage from './components/public/ErrorPage';
import AdminProjectsPage from './components/admin/AdminProjectsPage';
import AdminCreateProjectPage from './components/admin/AdminCreateProjectPage';
import AdminProjectPage from './components/admin/AdminProjectPage';

function App() {
  return (
    <>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<HomePage />} ></Route>
            <Route path='/projects' element={<ProjectsPage />} ></Route>
            <Route path='/projects/:id' element={<ProjectPage />} ></Route>
            <Route path='/login' element={<AdminLoginPage />} ></Route>
            <Route path='/admin/home' element={<AdminHomePage />} ></Route>
            <Route path='/admin/projects' element={<AdminProjectsPage />} ></Route>
            <Route path='/admin/projects/:id' element={<AdminProjectPage />} ></Route>
            <Route path='/admin/projects/create' element={<AdminCreateProjectPage />} ></Route>
            <Route path='/admin/projects/:id/edit' element={<AdminCreateProjectPage />} ></Route>
            <Route path='/*' element={<ErrorPage />} ></Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </>
  )
}

export default App
