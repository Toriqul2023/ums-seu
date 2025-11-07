'use client'

import React, { useContext, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { auth, MyContext } from '../context/context'
import { updateProfile } from 'firebase/auth'
import { useRouter } from 'next/navigation'


const page = () => {
  
 
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
      } = useForm()
      const {handleReg,user,setUser,updateName}=useContext(MyContext)
      const router = useRouter();
      
      
      // Redirect if the user is already logged in
    
      const  onSubmit = (data) => {
        const formData = new FormData();
        
        formData.append('email', data.email);
        formData.append('name', data.name);
        formData.append('password', data.password);
        formData.append('image', data.image[0]);
     
        const settings = {
            method: 'POST',
        
            body: formData 
        };
        try{
              console.log(data.email,data.password)
              handleReg(data.email,data.password).then(()=>{
                updateName(data.name)
                setUser(user)
              })
             
              
              fetch(`http://localhost:9000/user`,settings)
              .then(result => result.json()) 
              .then((datas)=>{
                console.log(datas.token)
                localStorage.setItem("jsonToken", datas.token)
                console.log(localStorage.getItem("jsonToken"))
                
                
                // window.location.reload() 
                
              })
              
             
              
        }
        catch (error) {
            console.error('Error:', error);
        }
      
    }
console.log(user)
  return (
    
    <div className='flex justify-center items-center bg-white min-h-screen'>
        <div className='w-[600px]'>
            <div className='bg-[#1E293B] p-[20%] text-center place-self-center rounded-2xl'>
              {user?.displayName}
                <h3 className='text-3xl font-bold mb-5'>Welcome to
                SEU UMS</h3>
               <button onClick={()=>signIn()}>Log in</button>
                <form onSubmit={handleSubmit(onSubmit)}>
      <input type="file" name="image" {...register('image')} />
<label className="input input-bordered flex items-center gap-2 mb-4">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-4 w-4 opacity-70">
    <path
      d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
    <path
      d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
  </svg>
  <input type="text" className="grow text-white" placeholder="Email" {...register("email")} />
</label>
<label className="input input-bordered flex items-center gap-2 mb-4">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-4 w-4 opacity-70">
    <path
      d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.47Z" />
  </svg>
  <input type="text" className="grow" placeholder="Name" {...register("name")}/>
</label>
<label className="input input-bordered flex items-center gap-2 mb-4">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-4 w-4 opacity-70">
    <path
      fillRule="evenodd"
      d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
      clipRule="evenodd" />
  </svg>
  <input type="password" className="grow "  {...register("password")} />
</label>
<label className="input input-bordered flex items-center gap-2 ">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-4 w-4 opacity-70">
    <path
      fillRule="evenodd"
      d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
      clipRule="evenodd" />
  </svg>
  <input type="Submit" className="grow" />
</label>
</form>
                
            </div>
            
        </div>
    </div>
  )
}

export default page