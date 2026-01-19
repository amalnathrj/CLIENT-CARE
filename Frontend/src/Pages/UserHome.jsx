import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Aside from '../Components/Aside';
import { Link } from 'react-router-dom';



const UserHome = () => {


    return (
        <>



            <div className="bg-dark vh-100 d-flex flex-column">

                {/* Navbar */}
                <Navbar />

                {/* Main content */}
                <div className="d-flex flex-grow-1" style={{ overflow: "hidden" }}>

                    {/* Sidebar */}
                    <Aside />

                    {/* Main content area */}
                    <main
                        className="flex-grow-1 p-3"
                        style={{
                            backgroundColor: "#121212",
                            color: "white",
                            overflowY: "auto",
                        }}
                    >
                        <h1 style={{ marginBottom: "20px" }}>Your Tickets</h1>

                        {/* Example ticket table or content */}
                        <div className="bg-secondary p-3 rounded" style={{ minHeight: "80vh" }}>
                            {/* Ticket list or cards go here */}
                            <table className="table table-dark table-hover ">
                                <thead>
                                    <tr>
                                        <th>Ticket ID</th>
                                        <th>Created Date</th>
                                        <th>Subject</th>
                                        <th>Status</th>
                                        <th>Manage</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>1</td>
                                        <td>10-12-2025</td>
                                        <td>Technical issue</td>
                                        <td>
                                            <span className="badge bg-warning">In Progress</span>
                                        </td>
                                        <td>
                                            <Link to='/Ticketdetails'><button className="btn btn-outline-light btn-sm">Manage</button></Link>
                                        </td>
                                    </tr>




                                </tbody>
                            </table>

                        </div>
                    </main>

                </div>
            </div>
        </>
    );
};

export default UserHome;
