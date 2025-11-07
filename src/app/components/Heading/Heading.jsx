'use client'
import { faBell } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Heading = ({info}) => {
  return (
    <div>
       <div className={` text-white bg-[#1E293B] py-[5%] w-[100%] ${info?.name ? 'pl-[20%]':'pl-[25%]'} mt-[5%]
       
       `}>
                 <h3 className="text-4xl mb-3 font-bold">Welcome back!</h3>
                 <p className="text-xs"> <span><FontAwesomeIcon  icon={faBell} /></span>  Hey sunshine! Wishing you a day filled with boundless joy and endless smiles!</p>
      
        </div>
    </div>
  )
}

export default Heading