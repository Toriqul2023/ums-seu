'use client'
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

 
import { createContext, useEffect, useState } from "react"
import { app } from "../Firebase/firebase";

export const MyContext=createContext()

export const auth = getAuth(app);
const Contextprovider=({children})=>{
    const [user,setUser]=useState()

    const [loading, setLoading] = useState(true); 
   
    useEffect(()=>{
        

      onAuthStateChanged(auth,user=>{
        if(user){
         setUser(user)
        
        }else{
          setUser(null)
        }
        setLoading(false);
      
          
         }
      )  
   
  
     
}  
,[])
  
      const handleReg=(email,password)=>{
        return createUserWithEmailAndPassword(auth, email, password)
      }
      const handleSignOut=()=>{
        return signOut(auth);
      }
      const updateName=(name)=>
      {
        updateProfile(auth.currentUser, {
          displayName: name,
        }).then(() => {
         
          
        }).catch((error) => {
          // An error occurred
          // ...
        });
      }


   


 const info={
    handleReg,user,setUser,updateName,handleSignOut
 }

 if (loading) {
  return( 
             <SkeletonTheme baseColor="#202020" highlightColor="#444">
    <p>
      <Skeleton count={3} />
    </p>
  </SkeletonTheme>
 );  // Optionally show a loading spinner
}
    return <MyContext.Provider value={info}>{children}</MyContext.Provider>
}

export default Contextprovider;