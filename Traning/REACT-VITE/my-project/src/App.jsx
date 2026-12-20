
import './App.css'
import React from 'react'
import {Routes, Route, Link} from 'react-router-dom'
import About from'./About'
import Nav from './Nav'


function App() {


  return (
    <>
  <Link to="/">About</Link>


<div>
  
<Routes>
  <Route path="/" element={<About/>} />
  <Route path='/nav' element={<Nav/>} />

</Routes>
</div>

    </>
  )
}

export default App
