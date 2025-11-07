import Link from 'next/link'
import React from 'react'

const Course = () => {
  return (
    <>
        <div >
          <div>
          <ul className="text-white flex my-5 text-sm">
            <li className="mr-4 ml-0"><Link href={""}>About</Link></li>
            <li className="mr-4 ml-0"><Link href={""}>Registered Class</Link></li>
            <li className="mr-3 ml-0"><Link href={""}>Class Attendance</Link></li>
          </ul>
          </div>
          <div className="grid lg:grid-cols-4 gap-5">
             <div className="bg-[#1E293B] text-center p-[50px] rounded-xl ">
              <p className="text-5xl font-bold mb-2 text-[#3B82F6]">0</p>
              <h3 className="text-base mb-2 text-[#3B82F6]">Preregistered Courses</h3>
              <p className="text-[#94A3B8]">Total:
              0 Credits</p>
              </div> 
             <div className="bg-[#1E293B] text-center p-[50px] rounded-xl ">
              <p className="text-5xl font-bold mb-2 text-[#F59E0B]">0</p>
              <h3 className="text-[#F59E0B] text-base mb-2">Preregistered Courses</h3>
              <p className="text-[#94A3B8]">Total:
              0 Credits</p>
              </div> 
             <div className="bg-[#1E293B] text-center p-[50px] rounded-xl ">
              <p className="text-5xl font-bold mb-2 text-[#6366F1]">0</p>
              <h3 className="text-base mb-2 text-[#6366F1]">Preregistered Courses</h3>
              <p className="text-[#94A3B8]">Total:
              0 Credits</p>
              </div> 
             <div className="bg-[#1E293B] text-center p-[50px] rounded-xl items-center">
              <p className="text-2xl font-bold mt-2 mb-5 text-[#EF4444]">৳ -45,175.00</p>
              <h3 className="text-base mb-2 text-[#EF4444]">Due Amount</h3>
              
              </div> 
             
          </div>

        </div>
    </>
  )
}

export default Course