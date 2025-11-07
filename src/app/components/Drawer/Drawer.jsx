'use client'
import Image from 'next/image'
import Link from 'next/link'
import './Drawer.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHome, faPenToSquare } from '@fortawesome/free-solid-svg-icons'
import Profile from '../../../../public/profile.jpg'

const Drawer = ({info}) => {
 
 
   
  return (
    
    <>
    <div className='  bg-[#0F172A] '>
        <div className={`w-70  z-[999] ${info ? 'hidden':'block'}`}>
        <div className="drawer drawer-open">
  <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
  <div className="drawer-content flex flex-col items-center justify-center">
    {/* Page content here */}
   
  </div>
  <div className="drawer-side">
    <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
    <ul className="menu bg-[#0F172A] text-base-content min-h-full w-72 px-4 py-0 sticky pt-[50px]">
      {/* Sidebar content here */}
      <div className='w-[100%] text-white text-center'>
      <Image id='infopic' className=' block rounded-full mx-[auto]' width={500} height={500} src={Profile}
      />
      <h2 className='text-base mt-5'>Md. Toriqul Islam</h2>
      <p className='text-[#83A3AF]'>2024100000483</p>
      </div>

      <div className='mt-5 '>
      <li className='bg-[#2C3344] text-center  rounded-xl'><Link className='text-white' href={""}><span className='mr-3'><FontAwesomeIcon icon={faHome}/></span>Dashboard</Link></li>
      <h4 className='my-5 ml-4'>LEARNING MANAGEMENT SYTEM</h4>
      <li><Link className='text-white' href={""}><span className='mr-3'><FontAwesomeIcon icon={faPenToSquare}/></span>Preregistration</Link></li>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>

      </div>
      <div className='mt-5 '>
   
      <h4 className='my-5 ml-3'>ACCOUNTS</h4>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>
      <li><Link className='text-white' href={""}><span className='mr-5'>i</span>Sidebar Item 2</Link></li>
     </div>
    </ul>
  </div>
</div>
        </div>
    </div>
   

    </>
  )
}

export default Drawer