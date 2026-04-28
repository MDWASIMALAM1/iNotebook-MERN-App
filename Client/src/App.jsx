import React, { useState } from "react";
import Navbar from "./Component/Navbar";
import Home from "./Component/Home";
import About from "./Component/About";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NoteState from "./Context/notes/NoteState";
import Alert from "./Component/Alert";
import Signup from "./Component/Signup";
import Login from "./Component/Login";

function App() {
  const [alert, setAlert] =useState(null);
  const showAlert=(message,type)=>{
    setAlert({
      msg:message,
      type:type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  } 
  return (
    <>
      <NoteState>
        <BrowserRouter>
          <Navbar />
          <Alert alert={alert} />
          <div className=" container">
          <Routes>
            <Route path="/" element={<Home  showAlert={showAlert}/>} />
            <Route path="/about" element={<About   showAlert={showAlert}/>} />
            <Route path="/login" element={<Login  showAlert={showAlert}/>} />
            <Route path="/signup" element={<Signup showAlert={showAlert}/>} />
          </Routes>
          </div>
        </BrowserRouter>
      </NoteState>
      
    </>
  );
}

export default App;
