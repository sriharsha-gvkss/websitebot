import React from 'react'
import CareerHero from './carrer-comp/CareerHero'
import CareerForm from './carrer-comp/CareerForm'
import { Helmet } from 'react-helmet-async';

const Career = () => {
  return (
    <div>
      <Helmet>
        <title>Careers - GVKSS</title>
        <meta name="description" content="Explore career opportunities at GVKSS and join our team." />
        <meta property="og:title" content="Careers - GVKSS" />
        <meta property="og:description" content="Explore career opportunities at GVKSS and join our team." />
      </Helmet>
      {/**career hero section */}
      <CareerHero/>
      {/** jobs available section */}
      <CareerForm/>
      {/** Applying Details*/}
    </div>
  )
}

export default Career