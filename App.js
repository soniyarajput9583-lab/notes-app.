import { useState,useEffect } from "react";
import "./App.css";
export default function App(){
    const[note,setNote]=useState("");

    const [notes,setNotes]=useState([]);
    const[search,setSearch]= useState("");
    
    useEffect(()=>{
        const savedNotes =
        JSON.parse(localStorage.getItem("myNotes"));
        if(savedNotes){
            setNotes(savedNotes);
        }
    },[]);
    useEffect(()=>{
        localStorage.setItem("myNotes",JSON.stringify(notes));

    },[notes]);
    const addNote =()=>{
        if(note.trim()==="")return;

        setNotes([
        ...notes,
        {
            text:note,
            time:new Date().toLocaleString(),
            pinned:false
        }
    ]);setNote("");

    
    };
    const pinNote =(index)=>{
        const updated =[...notes];
        updated[index].pinned=!updated[index].pinned;
        setNotes(updated);
    };

    const filteredNotes= notes.filter((item)=>item.text.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b)=>b.pinned -a.pinned);
    const deleteNote =(index)=>{
        const updatedNotes = notes.filter((_,i)=>i !==index);
    };
    return (
        <div className="container">
            <h1>Notes App</h1>
            <p>Total Notes:{notes.length}</p>
            <div className="input-area">
                <input type="text"placeholder="Search notes.."value={search}onChange={(e)=>setSearch(e.target.value)}></input>
                <textarea placeholder="Write your note..." value={note} onChange={(e)=>setNote(e.target.value)}/>
                    <button onClick={ addNote}>Add Note</button>


            </div>
            <div className="notes-container">
                {filteredNotes.map((item,index)=>(
                    <div className="note-card"key={index}>
                        <h3 >{item.text}</h3>
                        <small>{item.time}</small>
                        <button onClick={addNote}>Add Note</button>
                        <button onClick={()=>pinNote(index)}></button>
                        <button onClick={()=>deleteNote(index)}>Delete</button>
                    </div>
                ))}

            </div>

        </div>
    )
}