import React, { createContext, useState } from 'react'
import { useContext, useEffect } from 'react';
import axios from 'axios';

const authContext =createContext()
function ContextProvider({children}) {
    const baseURL = import.meta.env.VITE_API_BASE_URL;
    const [user,setUser]=useState(null);
    const [notes, setNotes] = useState([]);

    const login =(user)=>{
        setUser(user)
    }
    const logout = ()=>{
      localStorage.removeItem('token')
      setUser(null)
      setNotes([]); 

    }

    useEffect(() => {
      const verifyUser = async () => {
      try {
      const res = await axios.get(`${baseURL}/auth/verify`,{
        headers:{
          Authorization:`Bearer ${localStorage.getItem("token")}`
        }
      })
        if(res.data.success) {
          setUser(res.data.user)
        } else {
          setUser(null)
        
      }
      }catch(error) {
        console.error("Verify error:", error.message);
      console.log(error)
      }
    }
      verifyUser()
      }, [])

  return (
    <authContext.Provider value={{user,login,logout,notes, setNotes }}>
      {children}
    </authContext.Provider>
  )
}

export const useAuth =()=>useContext(authContext);
export default ContextProvider;
