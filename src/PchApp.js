import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import PchNavBar from './components/PchNavBar'
import PchHome from './pages/PchHome'
import PchAbout from './pages/PchAbout'
import PchContact from './pages/PchContact'
import PchProduct from './pages/PchProduct'
import PchProductDetail from './pages/PchProductDetail'
import PchNotFound from './pages/PchNotFound'

export default function PchApp() {
  return (
    <div className='container border'>
        <h1>React Route - Demo [Phạm Công Hiếu]</h1>
        <hr/>
        <BrowserRouter>
            <PchNavBar />
            <Routes>
                <Route path='/' element={<PchHome />} />
                <Route path='/about' element = {<PchAbout />} />
                <Route path='/contact' element = {<PchContact />} />

                {/* Nested route  */}
                <Route path='/products' element = {<PchProduct />} >
                  <Route path=":id" element = {<PchProductDetail />} />
                </Route>

                {/* 404 page  */}
                <Route path='*' element = {<PchNotFound />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}