'use client'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Image from 'next/image'


import { useContext, useEffect, useState } from 'react'
import { MyContext } from '@/app/context/context'
import datafetchings from '../../../../lib/datafetching'
import {usegetUser} from '../../../../lib/getUser'


const  Basic  =() => {
    const {user}=useContext(MyContext)
    console.log(user)
  
    const infos=usegetUser(`http://localhost:9000/user?email=${user?.email}`)
    const codes=usegetUser(`http://localhost:9000/user/usercode`)
    console.log(codes)
    
   console.log(infos)
    
  return (
    <>
    <div className='mb-5 border-2 border-[#374252] rounded-2xl mt-5 outline-none'>
        <div className='basic-info text-center py-3 rounded-tr-2xl rounded-tl-2xl  bg-[#1E293B]'>
                <h3 className='text-lg'>Basic Information</h3>
        </div>
        <div className='lg:flex'>
       <div className='px-5 py-4  border-r-2 border-[#374252] lg:w-[40%]'>
        <div className='text-center'>
            {
               infos?.length >0 ? (
                     <Image style={{height:'100px',width:'100px'}}
                     className='rounded-full block mx-auto'
                     src={`http://localhost:9000/uploads/${infos[0].image}`}
                      width={500} height={500} />):(
                        <p>No profile image available</p>
                      )}
            
      
            <h1 className='text-xl mt-5'>{infos?.length>0 ? user?.email:''}</h1>
            <p className='text-sm'>Batch: 67</p>
            <p className='text-[#94A3B8] mb-5 text-'>{codes?.programm}</p>
            <p className='inline-block bg-[#4F46E5] text-white py-[10px] px-[80px] text-xs rounded-3xl hover:bg-[#4F46E5]'>
                View Full Profile
            </p>
        </div>
        
            <div className='grid grid-cols-2 gap-[2px] mt-3 text-sm'>
                 <div className='py-2 pl-2 bg-[#1E293B]'>
                     <h3>Code</h3>
                 </div>
                 <div className='py-2 pl-2 bg-[#1E293B]'>
                     <h3>{codes?.code}</h3>
                 </div>
                 <div className='py-2 pl-2'>
                     <h3>Id</h3>
                 </div>
                 <div className='py-2 pl-2'>
                     <h3>{codes?.id}</h3>
                 </div>
                 <div className='py-2 pl-2 bg-[#1E293B]'>
                     <h3>Program</h3>
                 </div>
                 <div className='py-2 pl-2 bg-[#1E293B]'>
                     <h3>{codes?.programm}</h3>
                 </div>
                 <div className='py-2 pl-2'>
                     <h3>Starting Semester</h3>
                 </div>
                 <div className='py-2 pl-2 '>
                     <h3>{codes?.startingSemester}</h3>
                 </div>
                 <div className='py-2 pl-2 bg-[#1E293B]'>
                     <h3>Last Semester</h3>
                 </div>
                 <div className='py-2 pl-2 bg-[#1E293B]'>
                     <h3>{codes?.lastSemester}</h3>
                 </div>
            </div>

       </div>
       <div className='grow p-5 items-center'>
             <div className='text-center bg-[#1E293B] py-5 rounded-2xl'>
                  <h3 className='#4F46E5 text-lg'>Adviser</h3>
                  <div className='p-5 '>
                    <div className='box w-[50px] h-[50px] bg-[#4F46E5] rounded-full mx-auto items-center relative mb-5'>
                            <h3 className='absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'>
                                   <FontAwesomeIcon icon={faUser}/>
                                </h3> 
                    </div>
                    <h3 className='text-lg'>No Advisor Decided Yet!</h3>
                    <p className='max-w-[300px] text-[#94A3B8] text-sm font-bold mx-auto'>Your adviser information will appear here very soon.</p>
                </div> 
             </div>
             <div className='my-3 text-center bg-[#1E293B] p-5 pb-[30px] text-center rounded-2xl'>
                <p className='text-lg text-start font-bold text-[#4F46E5]'>Your Growth</p>
                <p className='max-w-[300px] text-sm mx-auto mt-[70px]'>When you get the grade, your growth will be displayed.</p>
             </div>
       </div>
        </div>
    </div>
    </>
  )
}

export default Basic