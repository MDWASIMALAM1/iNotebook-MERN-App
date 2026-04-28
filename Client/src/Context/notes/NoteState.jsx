import { useState } from "react";
import NotesContext from "./noteContext";

const NoteState = (props) => {
  const host ="http://localhost:5000"

  const initialNotes = [];
  const [notes, setNotes] = useState(initialNotes);

  // Get All Notes
  const getNotes = async () => {
    //Api call  
    const response = await fetch(`${host}/api/notes/fetchallnotes`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
          'auth-token': localStorage.getItem("token")
      },
    });
    const json = await response.json();
    setNotes(json);
  };

  // ➕ Add Note
  const addNote =async (title, description, tag) => {
    //Api 
    const response =await fetch(`${host}/api/notes/addnote`,{
      method:'POST',
      headers:{
        'Content-Type':'application/json',
         "auth-token": localStorage.getItem("token")
       },
      body:JSON.stringify({title,description,tag})
    });
    const newNote = await response.json();
    setNotes([...notes, newNote]);
  };

  // ❌ Delete Note
  const deleteNote = async (id) => {
  const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'auth-token': localStorage.getItem("token")
    }
  });

  const json = await response.json();

  if (response.ok) {
    setNotes(notes.filter((note) => note._id !== id));
  } else {
    console.error("Delete failed:", json);
  }
};

  // ✏️ Edit Note
  const editNote =async (id, title, description, tag) => {

    //Api call
    const response =await fetch(`${host}/api/notes/updatenote/${id}` ,{
      method:'PUT',
      headers:{
        'Content-Type':'application/json',
         'auth-token': localStorage.getItem("token")
       },
      body:JSON.stringify({title,description,tag})
    });
    const json = await response.json();
    console.log(json);

  let newNotes=JSON.parse(JSON.stringify(notes))
//Logic to edit client notes
    for(let index=0; index<newNotes.length; index++){
      const element =newNotes[index];
      if(element._id===id){
    //eslint-disable-next-line react-hooks/immutability
        newNotes[index].title=title;
        newNotes[index].description=description;
        newNotes[index].tag=tag;
         break;
      }
     
    }
    
    setNotes(newNotes)
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, deleteNote, editNote, getNotes }}>
      {props.children}
    </NotesContext.Provider>
  );
};

export default NoteState;