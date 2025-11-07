'use client'
import Image from "next/image";
import Drawer from "../components/Drawer/Drawer";

import Link from "next/link";
import Nav from "../components/Nav/Nav";
import Heading from "../components/Heading/Heading";
import Course from "../components/Course/Course";
import Basic from "../components/Basic/Basic";
import Advices from "../components/Advised/Advices";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { Suspense, useState } from "react";

export default function Frontclient({children}) {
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
   
        <div className="ml-auto fixed top-0 bg-[#0F172A]  w-[100%]   py-2 flex items-center justify-end lg:justify-around">
        <button  onClick={handle} className={` btn bg-transparent border-none text-[20px] text-white ${drawerclose ? 'ml-3':'ml-[17%]'} hover:bg-transparent`}>
               <FontAwesomeIcon  icon={faBars}/>
            </button>
            <Nav/>
        </div>
        <div className="pt-[20%] lg:pt-0">
          <Heading info={{name:drawerclose}}/>
        </div>
        <div className={`${drawerclose ? 'px-[20px] lg:pl-[20%] lg:pr-[15%]':'px-[10px] lg:pl-[25%] lg:pr-[15%]'}`}>
         <Course></Course>
         {children[0]}
         <Advices info={drawerclose}/>

        </div>
    
        
       
       
       
        </div>
       
        
          
        
      

      
    </main>
  );
}
