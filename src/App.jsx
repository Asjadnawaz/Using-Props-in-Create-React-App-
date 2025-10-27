import React from 'react'
import ProfileCard from './Components/ProfileCard.jsx';
import './App.css'

const App = () => {
  const peopleDetails = [
    { name: 'Aisha', role: 'Frontend Developer' },
    { name: 'Bilal', role: 'Backend Developer' },
    { name: 'Farah', role: 'UI/UX Designer' },
    { name: 'Omar', role: 'DevOps Engineer' },
  ];

  return (
    <>
    <div className='main-div-app'>
    {
      peopleDetails.map( (item) => {
        return (
         <ProfileCard  
         naam = {item.name}
         role = {item.role}
         />)
      })

      }
      </div>
    </>
  )
}

export default App