import React from "react";

function Welcome() {

  const username = localStorage.getItem("username");

  return (

    <div className="container vh-100 d-flex justify-content-center align-items-center">

      <div className="card shadow p-5 text-center">

        <h1 className="mb-3">Welcome {username} 🎉</h1>

        <p className="text-muted">
          You have successfully logged in.
        </p>

      </div>

    </div>

  );
}

export default Welcome;