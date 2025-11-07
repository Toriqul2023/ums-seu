import React from 'react'

const SubHeading = ({info,tution}) => {
  return (
    
       
   <div className={` text-white bg-[#1E293B] py-5 pl-3 mt-[20%]  lg:mt-[3%]
       
       `}>
                 <h3 className={`text-2xl font-bold ml-3  ${!info ? 'ml-[17%]':'ml-3'}`}>{tution}</h3>
             
        </div>
   
   
  )
}

export default SubHeading