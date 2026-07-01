import React, { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeContext } from './context/ThemeContext'
import Users from './components/Users'
import UserDetail from './components/UserDetail'
import Layout from './components/Layout'
import Sidebar from './components/Sidebar'
import Comingsoon from './components/Comingsoon'

const App = () => {
  const [theme, setTheme] = useState('light');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div>

        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<Users />} />
            <Route path='/user/:id' element={<UserDetail />} />
            <Route path='/dashboard' element={<Comingsoon />} />
            <Route path='/settings' element={<Comingsoon />} />
            <Route path='/analytics' element={<Comingsoon />} />
            <Route path='/products' element={<Comingsoon />} />

          </Route>
        </Routes>


      </div>
    </ThemeContext.Provider>
  )
}

export default App
