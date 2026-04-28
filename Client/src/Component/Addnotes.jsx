import React, { useContext, useState } from 'react'
import notesContext from '../Context/notes/noteContext'

function Addnotes(props) {
  const context = useContext(notesContext);
  const { addNote } = context;

  const [note, setNote] = useState({
    title: "",
    description: "",
    tag: ""
  });

  const handleClick = (e) => {
    e.preventDefault();
    addNote(note.title, note.description, note.tag);

    // clear form after submit
    setNote({ title: "", description: "", tag: "" });
    props.showAlert("Note added successfully!", "success");
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  return (
    <div className="container my-4">
      <div className="card add-note-card p-4 shadow-lg">
        <h2 className="mb-3 text-center">📝 Add a New Note</h2>

        <form>

          {/* Title */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control custom-input"
              name="title"
              placeholder="Enter title"
              value={note.title}
              onChange={onChange}
              required
            />
          </div>

          {/* Description */}
          <div className="mb-3">
            <textarea
              className="form-control custom-input"
              name="description"
              rows="3"
              placeholder="Write your note..."
              value={note.description}
              onChange={onChange}
              required
            ></textarea>
          </div>

          {/* Tag */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control custom-input"
              name="tag"
              placeholder="Tag (optional)"
              value={note.tag}
              onChange={onChange}
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="btn btn-primary w-100 add-btn"
            disabled={note.title.length < 3 || note.description.length < 5}
            onClick={handleClick}
          >
            ➕ Add Note
          </button>

        </form>
      </div>
    </div>
  );
}

export default Addnotes;