import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate = useNavigate();

  function navToHome(){
    navigate('/');
  }

  return (
    <div>
      About page <button onClick={navToHome}>Move to home page</button>
    </div>
  )
}

export default About
