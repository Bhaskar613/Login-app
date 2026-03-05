import React, { useState, useEffect } from "react";
import axios from "axios";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Load saved username
  useEffect(() => {
    const savedUser = localStorage.getItem("username");
    if (savedUser) {
      setUsername(savedUser);
    }
  }, []);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "https://login-app-yli3.onrender.com/login",
        { username, password }
      );

      if (response.status === 200) {

        localStorage.setItem("username", username);

        window.location.href = "/welcome";
      }

    } catch (error) {

      setError(error.response.data.message);
    }
  };

  return (

    <div className="container vh-100 d-flex justify-content-center align-items-center">

      <div className="card shadow p-4" style={{width:"400px"}}>

        <h3 className="text-center mb-4">Login</h3>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">

            <label className="form-label">Username</label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={username}
              onChange={(e)=>setUsername(e.target.value)}
              required
            />

          </div>

          <div className="mb-3">

            <label className="form-label">Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
            />

          </div>

          <button className="btn btn-primary w-100" type="submit">
            Login
          </button>

        </form>

        {error && (
          <div className="alert alert-danger mt-3 text-center">
            {error}
          </div>
        )}

      </div>

    </div>

  );
}

export default Login;