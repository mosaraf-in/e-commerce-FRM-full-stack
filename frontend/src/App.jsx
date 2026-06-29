import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '@/pages/HomePage'
import LoginUser from '@/pages/auth/LoginUser'
import MainLayout from '@/layout/MainLayout'
import RegisterUser from '@/pages/auth/RegisterUser'
import AuthLayout from '@/layout/AuthLayout'
import ProtectedLayout from './layout/ProtectedLayout'
import Dashboard from '@/pages/Dashboard'
import ProfileUser from './pages/auth/ProfileUser'
import CartPage from '@/pages/CartPage'

const App = () => {
  return (
    <>
       <Routes>
        <Route path='/' element={<MainLayout/>}>
        <Route index element={<HomePage/>} />
        <Route path='/cart' element={<CartPage/>} />

        <Route element={<ProtectedLayout/>}>
          <Route path='/dashboard' element={<Dashboard/>} />
          <Route path='/profile' element={<ProfileUser/>} />
        </Route>
        </Route>

        <Route element={<AuthLayout/>}>
          <Route path='/login' Component={LoginUser}/>
          <Route path='/register' Component={RegisterUser}/>
        </Route>

      </Routes>
    </>
  )
}

export default App
