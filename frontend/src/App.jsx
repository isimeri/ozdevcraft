import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RequireAuth from "./RequireAuth"
import HomePage from './components/public/HomePage';
import ProjectsPage from './components/public/ProjectsPage';
import ProjectPage from './components/public/ProjectPage';
import ErrorPage from './components/public/ErrorPage';
// import AdminLoginPage from './components/admin/AdminLoginPage';
// import AdminHomePage from './components/admin/AdminHomePage';
// import AdminProjectsPage from './components/admin/AdminProjectsPage';
// import AdminCreateProjectPage from './components/admin/AdminCreateProjectPage';
// import AdminProjectPage from './components/admin/AdminProjectPage';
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
          <Route path='/login' element={<AdminLoginPage />} ></Route>
            <Route element={<RequireAuth />}>
              <Route path='/admin/home' element={
                <Suspense fallback={<AdminLoadingScreen />}>
                  <AdminHomePage />
                </Suspense>} >
              </Route>
              <Route path='/admin/projects' element={
                <Suspense fallback={<AdminLoadingScreen />}>
                  <AdminProjectsPage />
                </Suspense>
                } ></Route>
              <Route path='/admin/projects/:id' element={
                <Suspense fallback={<AdminLoadingScreen />}>
                  <AdminProjectPage />
                </Suspense>} >
              </Route>
              <Route path='/admin/projects/create' element={
                <Suspense fallback={<AdminLoadingScreen />}>
                  <AdminCreateProjectPage />
                </Suspense>} >
              </Route>
              <Route path='/admin/projects/:id/edit' element={
                <Suspense fallback={<AdminLoadingScreen />}>
                <AdminCreateProjectPage />
                </Suspense>} >
              </Route>
            </Route>
          <Route path='/*' element={<ErrorPage />} ></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
