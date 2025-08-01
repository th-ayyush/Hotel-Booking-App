import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './Pages/Home'
import Footer from './components/Footer'
import AllRooms from './Pages/AllRooms'
import RoomDetails from './Pages/RoomDetails'
import MyBookings from './Pages/MyBookings'
import HotelReg from './components/HotelReg'
import Layout from './Pages/hotelOwner/Layout'
import Dashboard from './Pages/hotelOwner/Dashboard'
import Listroom from './Pages/hotelOwner/Listroom'
import Addroom from './Pages/hotelOwner/Addroom'

const App = () => {
  const isOwnerPath=useLocation().pathname.includes('/owner')

  return (
    <div>
      { !isOwnerPath && <Navbar/>}
      {false && <HotelReg/>}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/rooms' element={<AllRooms/>}/>
          <Route path='/rooms/:id' element={<RoomDetails/>}/>
          <Route path='/my-bookings' element={<MyBookings/>}/>
          <Route path='/owner' element={<Layout/>}>
            <Route index element={<Dashboard/>}/>
            <Route path='add-room' element={<Addroom/>}/>
            <Route path='list-room' element={<Listroom/>}/>
          </Route>

        </Routes>
      </div>
      <Footer/>
    </div>
  )
}

export default App
