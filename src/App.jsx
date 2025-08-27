import React from 'react'
// import { Home } from '@mui/icons-material'
// import { Home } from '@mui/icons-material'
import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import AllProducts from './pages/allProducts'
import HomePage from './pages/Home'
import NotFound from './pages/Notfound'
import ProductDetails from './pages/ProductDetaails'
// import ColorSchemesExample from './component/NavbarBootstrap'

const App = () => {
  return (
    <>

    {/* <ColorSchemesExample/> */}
      <Routes>

        <Route path="/"  element={<HomePage/>}/>
        <Route path="/allProducts"  element={<AllProducts/>}/>
        <Route path="/about"  element={<About/>}/>

        <Route path="/allProducts/:id"  element={<ProductDetails/>}/>

        <Route path="*"  element={<NotFound/>}/>

      </Routes> 
    </>
  )
}

export default App