import React, { useState } from 'react';

function Signup(props) {
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    if (credentials.password !== credentials.confirmPassword) {
      props.showAlert("Passwords do not match", "danger");
      return;
    }
    
    // Here you would typically send the credentials to your backend API
    const {name, email, password} = credentials;
    const response=await fetch("http://localhost:5000/api/auth/createuser", {
      method:'POST',
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({name, email, password})
      });
      const json=await response.json();
      console.log(json);
      if(json.success){
        // Save the auth token and redirect
        localStorage.setItem('token', json.authToken);
        // Redirect to home or login page
        window.location.href = "/login"; // Change this to your desired route
        props.showAlert("Account created successfully!", "success");

      } else {
        props.showAlert("Invalid credentials", "danger");
      }

  };

  return (
    <div
      style={{
        minHeight: "80vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <div
        className="card p-4 shadow-lg"
        style={{ width: "400px", borderRadius: "15px" }}
      >
        <h2 className="text-center mb-4">Create Account</h2>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-3">
            <label>Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Enter your name"
              value={credentials.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="Enter email"
              value={credentials.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3 position-relative">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              name="password"
              placeholder="Enter password"
              value={credentials.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-3 position-relative">
            <label>Confirm Password</label>
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              name="confirmPassword"
              placeholder="Confirm password"
              value={credentials.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {/* Show/Hide Toggle */}
          <div className="form-check mb-3">
            <input
              type="checkbox"
              className="form-check-input"
              id="showPassword"
              onChange={() => setShowPassword(!showPassword)}
            />
            <label className="form-check-label" htmlFor="showPassword">
              Show Password
            </label>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;