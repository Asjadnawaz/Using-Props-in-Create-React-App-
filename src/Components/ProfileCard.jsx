import React from 'react'
import './ProfileCard.css';
import { RxAvatar } from "react-icons/rx";

const ProfileCard = ({naam, role}) => {
  return (
    <>
        <div className='main-div'>
            <span className='avatar'><RxAvatar /></span>
            <h1 className='name'>{naam}</h1>
            <p className='role'>{role}</p>
        </div>
    </>
  )
}

export default ProfileCard