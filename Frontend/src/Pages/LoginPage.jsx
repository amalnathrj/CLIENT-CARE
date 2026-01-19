import React from "react";
import Icon from "../assets/Icon.png";
import { Link } from "react-router-dom";


const LoginPage = () => {
  return (
    <div className="bg-dark vh-100 d-flex justify-content-center align-items-center">
      {/* Outer container with icon + form side by side */}
      <div className="bg-black p-5 rounded shadow d-flex w-50">
        {/* Left Side - Icon */}
        <div className="d-flex justify-content-center align-items-center w-50">
          <img
            src={Icon}
            alt="Logo"
            style={{ width: "120px", height: "120px" }}
          />
          <h2 style={{ color: "#06508d", fontWeight: "800", letterSpacing: "3px" }}>Welcome back!</h2>



        </div>

        {/* Right Side - Login Form */}
        <div className="w-50 ps-4">


          <form>
            <div className="mb-3">
              <input
                className="form-control"
                type="text"
                placeholder="Enter Email or Username"
              />
            </div>

            <div className="mb-3">
              <input
                className="form-control"
                type="password"
                placeholder="Enter Password"
              />
            </div>

            <Link to={'/'} > <button style={{ backgroundColor: "#ecc33e" }} className="btn  w-100">Login</button></Link>
            <button style={{backgroundColor:"#c7c7c7ff"}} className="btn w-100 mt-3"> <i className="fa-brands fa-google"></i> Signin with Google</button>
            <div className="mt-4 text-center">
              <p style={{ fontSize: "14px" }} className="text-light">
                New user?{" "}
                <Link
                  to="/Register"
                  className="text-info text-decoration-none fw-bold"
                >
                  Register here
                </Link>
              </p>
              <p style={{ fontSize: "14px" }} className="text-light">
                Administrator?{" "}
                <Link
                  to="/Adminlogin"
                  className="text-warning text-decoration-none fw-bold"
                >
                  Login here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
