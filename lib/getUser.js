'use client'
import { MyContext } from "@/app/context/context";
import { useContext, useEffect, useState } from "react";

export   function usegetUser(url){
    const {user}=useContext(MyContext)
    const [infos,setInfos]=useState()
    useEffect(()=>{
         fetch(url)
         .then(res=>res.json())
         .then(data=>setInfos(data))
    },[user])
    return infos;
}