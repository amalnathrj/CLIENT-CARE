import React from "react";
import Icon from "../assets/Icon.png";
import { Link } from "react-router-dom";

const RegisterPage = () => {
  return (
    <div className="bg-dark vh-100 d-flex justify-content-center align-items-center">
      {/* Outer container with icon + form side by side */}
      <div className="bg-black p-5 rounded shadow d-flex w-50">
        
        {/* Left Side - Icon + Text */}
        <div className="d-flex flex-column justify-content-center align-items-center w-50 text-center">
          <img
            src={Icon}
            alt="Logo"
            style={{ width: "120px", height: "120px" }}
          />
          <h2 
            style={{
              color: "#06508d",
              fontWeight: "800",
              letterSpacing: "3px",
              marginTop: "15px"
            }}
          >
            Create Account
          </h2>
        </div>

        {/* Right Side - Register Form */}
        <div className="w-50 ps-4 d-flex flex-column justify-content-center">
          <form>
            <div className="mb-3">
              <input
                className="form-control"
                type="text"
                placeholder="Enter Username"
              />
            </div>

            <div className="mb-3">
              <input
                className="form-control"
                type="email"
                placeholder="Enter Email"
              />
            </div>

            <div className="mb-3 d-flex">
              <input
                className="form-control me-2"
                type="text"
                placeholder="Enter OTP"
              />
              <button
                type="button"
                className="btn btn-outline-warning"
                style={{ whiteSpace: "nowrap" }}
              >
                Get OTP
              </button>
            </div>

            <div className="mb-3">
              <input
                className="form-control"
                type="password"
                placeholder="Enter Password"
              />
            </div>

            <button
              style={{ backgroundColor: "#ecc33e" }}
              className="btn w-100 mb-3"
            >
              Register
            </button>

            <h6 className="text-light text-center">
              Already have an account?{" "}
              <Link to="/Login" className="text-decoration-none" style={{ color: "#0da5fdff" }}>
                Login here
              </Link>
            </h6>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
