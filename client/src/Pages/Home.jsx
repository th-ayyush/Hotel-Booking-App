import React from 'react'
import Hero from '../components/Hero'
import Featured from '../components/Featured'
import ExclusiveOffers from '../components/ExclusiveOffers'
import Testimonials from '../components/Testimonials'
import Newsletter from '../components/Newsletter'

const Home = () => {
  return (
    <div>
      <Hero/>
      <Featured/>
      <ExclusiveOffers/>
      <Testimonials/>
      <Newsletter/>
    </div>
  )
}

export default Home
