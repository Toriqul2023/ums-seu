'use client'
import { faMagnifyingGlass, faMessage } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Image from 'next/image'
import Profile from '../../../../public/profile.jpg'
import Link from 'next/link'
import { useContext } from 'react'
import { MyContext } from '@/app/context/context'

const Nav = () => {
     const {user,setUser,handleSignOut}=useContext(MyContext)
     console.log(user?.email)
  return (
    <>
       <ul className='ml-auto lg:flex hidden lg:block'>
             
               {
                    user?.email ? (<button onClick={handleSignOut}>Log Out</button>):
            (
                   <Link href={'/login'}>
                      Log in
                  </Link>)          }
              
              <li className="px-2  mr-2">
                   <Link href={''}><FontAwesomeIcon icon={faMagnifyingGlass} /></Link>
              </li>
              <li className="px-5  mr-2">
                   <Link href={''}><FontAwesomeIcon icon={faMessage} /></Link>
              </li>
              <li className="px-5  mr-2">
                   <Link href={''}><FontAwesomeIcon icon={faMagnifyingGlass} /></Link>
              </li>
              <li className="px-5  mr-2"> 
                   <Link  href={''}><Image style={{width:'30px',height:'30px',borderRadius:'100%'}} src={Profile} height={500} width={500}/></Link>
              </li>

              </ul>
    </>
  )
}

export default Nav