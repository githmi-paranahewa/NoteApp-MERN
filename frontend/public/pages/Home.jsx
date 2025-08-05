import React, { useEffect } from 'react'
import NavBar from '../../src/components/NavBar'
import { useState } from 'react'
import NoteModel from '../../src/components/NoteModel'
import axios from 'axios'
import NoteCard from '../../src/components/NoteCard'
import { useAuth } from '../../src/context/ContextProvider';
import { toast } from 'react-toastify'
function Home() {
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  const [isModelOpen,setModelOpen]=useState(false)
  const [fiteredNotes,setFilteredNotes]=useState([])
  // const [notes,setNotes]=useState([])
  const { notes, setNotes ,user } = useAuth();
 
  const [currentNote, setCurrentNote]=useState(null)
  const [query,setQuery]=useState('')

  useEffect(()=>{
    
    console.log("fetching....notes")
   
    fetchNotes()
  },[])

  useEffect(()=>{
    setFilteredNotes(
      notes.filter((note)=>
        note.title.toLowerCase().includes(query.toLowerCase()) ||
        note.description.toLowerCase().includes(query.toLowerCase())
    )
    )
  },[query,notes])

  const fetchNotes =async ()=>{
    try{
      
      const {data}=await axios.get(`${baseURL}/note`,{
        headers:{
          Authorization:`Bearer ${localStorage.getItem("token")}`
        }
      })
      setNotes(data.notes)
    
    }catch(err){
      console.log(err)
    }
  }
  const closeModel =()=>{
    setModelOpen(false)
  }

  const onEdit =(note)=>{
    setCurrentNote(note)
    setModelOpen(true)
  }

  const addNote = async(title,description) =>{
    try{
      const response = await axios.post(`${baseURL}/note/add`,{title,description},{
        headers:{
          Authorization:`Bearer ${localStorage.getItem("token")}`
        }
      });
      if(response.data.success){
        fetchNotes()
        closeModel()
      }
    }catch(err){
      console.log(err)
    }
  }

  const editNote = async(id,title,description) =>{
    try{
      const response = await axios.put(`${baseURL}/note/${id}`,{title,description},{
        headers:{
          Authorization:`Bearer ${localStorage.getItem("token")}`
        }
      });
      if(response.data.success){
        toast.success("Note Updated!", {style: {
          backgroundColor: '#1d4ed8', // blue background
          color: '#ffffff'            // white text
        }})
        fetchNotes()
        closeModel()
      }
    }catch(err){
      console.log(err)
    }
  }

  const deleteNote = async (id)=>{
    try{
      const response = await axios.delete(`${baseURL}/note/${id}`,{
        headers:{
          Authorization:`Bearer ${localStorage.getItem("token")}`
        }
      });
      if(response.data.success){
        toast.success("Note Deleted!")
        fetchNotes()  
        
      }
    }catch(err){
      console.log(err)
    }
  }

  return (
    <div className='bg-gray-100 min-h-screen'>
      <NavBar setQuery={setQuery}/>
      <div >
      {user? 
      <>
      <div className='px-8 pt-4 grid grid-cols-1 md:grid-cols-3 gap-6 '>
        {(fiteredNotes.length > 0) ? fiteredNotes.map(note=>(
          <NoteCard key={note._id} note ={note} onEdit={onEdit} deleteNote={deleteNote}/>
        )):<p>No Notes</p>}
      </div>
      
      <button 
      onClick={()=>{setModelOpen(true)}}
      
      className='fixed right-4 bottom-4  text-2xl bg-teal-500 text-white font-bold p-4  rounded-full'>
        +
        </button>
      {isModelOpen && <NoteModel closeModel={closeModel} addnote={addNote} currentNote={currentNote} editNote={editNote} />}
      </>
      :"Please Login"}
    </div>
    
    
    </div>
  )
}

export default Home
