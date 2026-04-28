import React, { useContext } from 'react'
import notesContext from '../Context/notes/noteContext'
import "./Noteitems.css";

function Noteitem(props) {
  const { note ,updateNote, showAlert} = props;
  
   const context = useContext(notesContext);
  const { deleteNote,editNote } = context;

  return (
    <div className="col-md-4">
      <div className="card my-3 shadow-sm border-0 note-card">
        <div className="card-body">
          
          {/* Header */}
          <div className="d-flex justify-content-between align-items-start">
            <h5 className="card-title fw-bold">{note.title}</h5>

            <div className="icon-group">
              <i 
                className="fa-solid fa-pen-to-square mx-2 text-primary icon-btn"
                onClick={() => editNote(note)}
                title="Edit"
                onClick={() => updateNote(note) }
              ></i>

             <i 
  className="fa-solid fa-trash text-danger icon-btn"
  onClick={async () => {
    await deleteNote(note._id);
    showAlert("Note deleted successfully!", "success");
  }}
  title="Delete"
/>
            </div>
          </div>

          {/* Description */}
          <p className="card-text text-muted mt-2">
            {note.description}
          </p>

          {/* Tag */}
          <span className="badge bg-secondary">
            {note.tag}
          </span>

        </div>
      </div>
    </div>
  )
}

export default Noteitem;