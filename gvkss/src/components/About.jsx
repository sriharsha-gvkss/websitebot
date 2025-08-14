import React from 'react'
import AboutHero from './about-comp/AboutHero'
import Services from './about-comp/Services'
import Team from './about-comp/Team'
import Location from './about-comp/Location'
import { Helmet } from 'react-helmet-async';

const About = () => {
  return (
    <div className='flex flex-col justify-center items-center'>
      <Helmet>
        <title>About Us - GVKSS</title>
        <meta name="description" content="Learn more about GVKSS, our mission, and our team." />
        <meta property="og:title" content="About Us - GVKSS" />
        <meta property="og:description" content="Learn more about GVKSS, our mission, and our team." />
      </Helmet>
      {/**hero section */}
      <AboutHero/>
      {/**our services */}
      <Services/>
      {/**Our Team */}
      <Team/>
      {/**map */}
      <Location/>
    </div>
  )
}

export default About