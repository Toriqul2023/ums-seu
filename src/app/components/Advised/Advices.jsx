import React from 'react'
import './Advices.css'

const Advices = ({info}) => {
  return (
    <div className='bg-[#1E293B] mb-5 rounded-2xl '>
        <h3 className='text-center text-lg py-5'>Advised Section</h3>
        <div className='px-5'>

        <div role="tablist" className="tabs tabs-bordered">
  <input type="radio" name="my_tabs_1" role="tab" className={`tab input ${info ? 'lg:px-[170px]':'lg:px-[170px]'}`} aria-label="Overview" />
  <div role="tabpanel" className="tab-content p-10">Tab content 1</div>

  <input
    type="radio"
    name="my_tabs_1"
    role="tab"
    className={`tab input ${info ? 'lg:px-[175px]':'lg:px-[150px]'}`}
    aria-label="Weekly"
    defaultChecked />
  <div role="tabpanel" className="tab-content lg:p-10">
  <div className="overflow-x-auto">
  <table className="table table-zebra-red-500 text-center">
    {/* head */}
    <thead className='text-lg'>
      <tr>
        
        <th>Section</th>
        <th>Course Title</th>
        <th>Schedule</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      <tr>
        
        <td>CSE141.13</td>
        <td>Computer Fundamentals</td>
        <td>MON # 16:30:00 - 17:50:00 @ SEU319<br/>
        WED # 16:30:00 - 17:50:00 @ SEU319</td>
      </tr>
      <tr>
        
        <td>CSE141.13</td>
        <td>Computer Fundamentals</td>
        <td>MON # 16:30:00 - 17:50:00 @ SEU319<br/>
        WED # 16:30:00 - 17:50:00 @ SEU319</td>
      </tr>
      <tr>
        
        <td>CSE141.13</td>
        <td>Computer Fundamentals</td>
        <td>MON # 16:30:00 - 17:50:00 @ SEU319<br/>
        WED # 16:30:00 - 17:50:00 @ SEU319</td>
      </tr>
      <tr>
        
        <td>CSE141.13</td>
        <td>Computer Fundamentals</td>
        <td>MON # 16:30:00 - 17:50:00 @ SEU319<br/>
        WED # 16:30:00 - 17:50:00 @ SEU319</td>
      </tr>
   
    
    
    </tbody>
  </table>
</div>
  </div>

  <input type="radio" name="my_tabs_1" role="tab" className={`tab input ${info ? 'lg:px-[170px]':'lg:px-[146px]'}`} aria-label="Daily" />
  <div role="tabpanel" className="tab-content p-10">Tab content 3</div>
</div>  


        </div>
    </div>
  )
}

export default Advices