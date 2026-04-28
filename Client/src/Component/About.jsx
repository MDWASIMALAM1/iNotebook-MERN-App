import React, { useEffect } from "react";
import { motion } from "framer-motion";

function About() {

  // Apply full dark background
  useEffect(() => {
    document.body.style.background = "#121212";
    document.body.style.color = "#ffffff";
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(135deg, #1e1e2f, #121212)",
        padding: "40px 20px",
      }}
    >
      <div className="container-fluid">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-5"
        >
          <h1 className="fw-bold">📒 iNotebook</h1>
          <p className="lead">
            Your secure and smart place to manage notes.
          </p>
        </motion.div>

        {/* About Project */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="card shadow-lg border-0 rounded-4 mb-4 bg-dark text-white"
        >
          <div className="card-body p-4">
            <h3 className="fw-bold mb-3">About the Project</h3>
            <p className="text-light">
              iNotebook is a full-stack MERN application that allows users to
              securely create, edit, and delete notes. It ensures privacy using
              authentication and provides a smooth and responsive user experience.
            </p>
          </div>
        </motion.div>

        {/* Features */}
        <h3 className="text-center mb-4 fw-bold">✨ Features</h3>

        <div className="row text-center mb-4">

          <div className="col-md-4 mb-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card bg-dark text-white shadow border-0 h-100"
            >
              <div className="card-body">
                <h5>🔒 Secure</h5>
                <p className="text-light">
                  Your notes are protected with authentication.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="col-md-4 mb-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card bg-dark text-white shadow border-0 h-100"
            >
              <div className="card-body">
                <h5>⚡ Fast</h5>
                <p className="text-light">
                  Smooth and responsive experience.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="col-md-4 mb-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card bg-dark text-white shadow border-0 h-100"
            >
              <div className="card-body">
                <h5>📝 Easy to Use</h5>
                <p className="text-light">
                  Simple interface to manage notes efficiently.
                </p>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Tech Stack */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="card bg-dark text-white shadow border-0 rounded-4 mb-4"
        >
          <div className="card-body p-4">
            <h3 className="fw-bold mb-3">⚙️ Tech Stack</h3>
            <ul className="text-light">
              <li>React.js + Bootstrap</li>
              <li>Node.js + Express</li>
              <li>MongoDB</li>
              <li>JWT Authentication</li>
            </ul>
          </div>
        </motion.div>

        {/* Developer Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
          className="card bg-dark text-white shadow-lg border-0 rounded-4 text-center mt-4"
        >
          <div className="card-body p-4">

            <div style={{ fontSize: "40px" }}>👨‍💻</div>

            <h3 className="fw-bold mb-2">Developer</h3>

            <p className="fw-semibold mb-1 text-light">
              Md Wasim Alam 
            </p>

            <p className="text-light">
              Passionate MERN stack developer focused on building modern,
              responsive, and user-friendly web applications.
            </p>

          </div>
        </motion.div>

      </div>
    </div>
  );
}

export default About;