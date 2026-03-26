import React from 'react'
import { HashRouter ,Route,Routes} from "react-router"
import HomePage from "../Pages/HomePage" 
import AboutPage from "../Pages/AboutPage" 
import ManagementPage from "../Pages/ManagementPage" 
import ContactPage from "../Pages/ContactPage" 
import Navbar from "../Components/Navbar"
import Footer from "../Components/Footer"

const AllRoutes = () => {
  return (
    <>
      <HashRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<HomePage title="Madras Meals" />} />
          <Route path='/about' element={<AboutPage title="About --- Madras Meals" />} />
          <Route path='/management' element={<ManagementPage title="Management --- Madras Meals" />} />
          <Route path='/contact' element={<ContactPage title="Contact --- Madras Meals" />} />
        </Routes>
        <Footer/>
      </HashRouter>
    </>
  )
}

export default AllRoutes