import React, { useContext, useEffect, useRef, useState } from 'react';
import notesContext from '../Context/notes/noteContext';
import Noteitem from './Noteitem';
import Addnotes from './Addnotes';

function Note(props) {
  const context = useContext(notesContext);
  const { notes, getNotes, editNote } = context;

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getNotes();
    } else {
      props.showAlert("Please login to access your notes", "warning");
      window.location.href = "/login";
    }
    // eslint-disable-next-line
  }, []);

  const ref = useRef(null);
  const closeRef = useRef(null);

  // 🧠 State for editing note
  const [note, setNote] = useState({
    id: "",
    title: "",
    description: "",
    tag: ""
  });

  // 📝 Open modal with existing note data
  const updateNote = (currentNote) => {
    setNote({
      id: currentNote._id,
      title: currentNote.title,
      description: currentNote.description,
      tag: currentNote.tag
    });
    props.showAlert("Note ready for editing", "info");
    ref.current.click();
  };

  // ✏️ Handle input changes
  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  // 💾 Save changes
  const handleClick = () => {
    editNote(note.id, note.title, note.description, note.tag);
    closeRef.current.click();
    props.showAlert("Note updated successfully!", "success");
  };

  return (
    <>
      <Addnotes showAlert={props.showAlert}/>

      {/* Hidden button to trigger modal */}
      <button
        ref={ref}
        type="button"
        className="btn btn-primary d-none"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Open Modal
      </button>

      {/* 🧾 Modal */}
      <div className="modal fade" id="exampleModal" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content shadow-lg rounded-4">

            <div className="modal-header bg-dark text-white">
              <h5 className="modal-title">✏️ Edit Note</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">

              {/* Title */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Title</label>
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={note.title}
                  onChange={onChange}
                />
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  className="form-control"
                  name="description"
                  rows="4"
                  value={note.description}
                  onChange={onChange}
                ></textarea>
              </div>

              {/* Tag */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Tag</label>
                <input
                  type="text"
                  className="form-control"
                  name="tag"
                  value={note.tag}
                  onChange={onChange}
                />
              </div>

            </div>

            <div className="modal-footer">
              <button
                ref={closeRef}
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleClick}
                disabled={note.title.length < 3 || note.description.length < 5}
              >
                💾 Save Changes
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Notes List */}
      <div className="container my-3">
        <h2 className="mb-3">📒 Your Notes</h2>
        <div className="container mx-2" >
        {notes.length==0 &&' No notes to display'}
        </div>
        <div className="row">
          {notes.map((note) => (
            <Noteitem
              note={note}
              updateNote={updateNote} showAlert={props.showAlert}
              key={note._id}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Note;