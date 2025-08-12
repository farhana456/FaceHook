import React from 'react'
import {Routes,Route} from 'react-router-dom';
import HomePage from './Pages/HomePage';
import LoginPage from './Pages/LoginPage'
import ProfilePage from './Pages/ProfilePage';
import RegistrationPage from './Pages/RegistrationPage';
import NotFoundPage from './Pages/NotFoundPage';

import PrivateRoutes from './routes/PrivateRoutes';

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<PrivateRoutes/>}>
           <Route element={<HomePage/>} path="/"/>
           <Route element={<ProfilePage/>} path="/me" />
        </Route>
        
        <Route element={<LoginPage/>} path="/login" exact />
        
        <Route element={<RegistrationPage/>} path="/register" />

        <Route element={<NotFoundPage/>} path="*" />
      </Routes>
    </>
  )
}
