'use client'
import React, { useState } from 'react'
import Drawer from './Drawer/Drawer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faBell } from '@fortawesome/free-solid-svg-icons'
import Nav from './Nav/Nav'
import SubHeading from './SubHeading/SubHeading'

const Speciallayout = ({children}) => {
    const [drawerclose,setDrawerclose]=useState(true)
 
    function handle(){
     if(drawerclose==true){
        setDrawerclose(false)
     }
     else{
        setDrawerclose(true)
     }
       
    }
  return (
 
         <main className="">
 
     
 <div className="fixed top-[20px]">
     <Drawer info={drawerclose} />
 </div>

 <div className="bg-[#0F172A]  ">

   <div className="ml-auto bg-[#0F172A] fixed top-0 w-[100%]   py-2 flex items-center justify-end lg:justify-around">
   <button  onClick={()=>handle()} className={` btn bg-transparent border-none text-[20px] text-white ${drawerclose ? 'ml-3':'ml-[17%]'} hover:bg-transparent`}>
          <FontAwesomeIcon  icon={faBars}/>
       </button>
       
       <Nav/>
   </div>
  <SubHeading info={drawerclose} tution={`Preregistration`}  />
  
   <div className={`${drawerclose ? 'px-[20px] lg:pl-[20%] lg:pr-[15%]':'px-[10px] lg:pl-[25%] lg:pr-[15%]'}  z-50 `}>
   {children}

   </div>
   </div>
  
   
     
   
 

 
</main>
    
  )
}

export default Speciallayout