import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import RequireAuth from "./RequireAuth";
import HomePage from './components/public/HomePage';
import ProjectsPage from './components/public/ProjectsPage';
import ProjectPage from './components/public/ProjectPage';
import ErrorPage from './components/public/ErrorPage';

import AdminLoadingScreen from './components/admin/AdminLoadingScreen';
const AdminLoginPage = React.lazy(() => import('./components/admin/AdminLoginPage'));
const AdminHomePage = React.lazy(() => import('./components/admin/AdminHomePage'));
const AdminProjectsPage = React.lazy(() => import('./components/admin/AdminProjectsPage'));
const AdminCreateProjectPage = React.lazy(() => import('./components/admin/AdminCreateProjectPage'));
const AdminProjectPage = React.lazy(() => import('./components/admin/AdminProjectPage'));



function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} ></Route>
          <Route path='/projects' element={<ProjectsPage />} ></Route>
          <Route path='/projects/:id' element={<ProjectPage />} ></Route>
          
            <Route element={
              <Suspense fallback={<AdminLoadingScreen />}>
                  <Outlet />
                </Suspense>}>
                <Route path='/login' element={<AdminLoginPage />} ></Route>
                <Route element={<RequireAuth />}>
                  <Route path='/admin/home' element={<AdminHomePage />} ></Route>
                  <Route path='/admin/projects' element={<AdminProjectsPage />} ></Route>
                  <Route path='/admin/projects/:id' element={<AdminProjectPage />} ></Route>
                  <Route path='/admin/projects/create' element={<AdminCreateProjectPage />} ></Route>
                  <Route path='/admin/projects/:id/edit' element={<AdminCreateProjectPage />} ></Route>
                </Route>
            </Route>
          <Route path='/*' element={<ErrorPage />} ></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
