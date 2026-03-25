import React from 'react'
import Hero from './Hero'
import About from './About'

const Layout = ({user}) => {
  return (
    <div>

        <Hero user={user}/>
        <About user={user}/>
      
    </div>
  )
}

export default Layout
