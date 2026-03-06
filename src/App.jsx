import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router'
import Formpage from './Pages/Formpage'

function App() {


  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Formpage/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
